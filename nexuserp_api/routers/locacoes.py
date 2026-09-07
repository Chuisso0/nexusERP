from fastapi import APIRouter, HTTPException, status
from database import get_db_connection
from schemas import LocacaoCreate
from pydantic import BaseModel
from typing import Optional, List
from datetime import date

router = APIRouter(prefix="/api/locacoes", tags=["Locações"])

# Schemas para o fluxo de devolução
class ItemDevolucao(BaseModel):
    id_equipamento: int
    quantidade_devolvida: int
    estado: str

class DevolucaoRequest(BaseModel):
    id_locacao: int
    itens: List[ItemDevolucao]
    observacoes: Optional[str] = None


@router.get("/")
def listar_locacoes():
    conn = get_db_connection()
    cur = conn.cursor()
    try:
        query = """
            SELECT 
                l.id_locacao,
                l.data_locacao,
                l.data_vencimento,
                l.status::text AS status,
                COALESCE(l.valor_frete, 0) AS valor_frete,
                c.nome_razao_social AS cliente_nome,
                c.cpf_cnpj AS cliente_cpf,
                COALESCE(p.meio_pagamento::text, 'Pix') AS meio_pagamento,
                COALESCE(SUM(el.quantidade), 0) AS total_itens,
                COALESCE(STRING_AGG(e.nome, ', '), 'Sem equipamentos') AS detalhe_equipamentos,
                (COALESCE(SUM(el.quantidade * el.valor_aplicado), 0) + COALESCE(l.valor_frete, 0)) AS valor_total
            FROM locacoes l
            INNER JOIN clientes c ON l.id_cliente = c.id_cliente
            LEFT JOIN pagamentos_locacao p ON l.id_locacao = p.id_locacao
            LEFT JOIN equipamentos_locacao el ON l.id_locacao = el.id_locacao
            LEFT JOIN equipamentos e ON el.id_equipamentos = e.id_equipamento
            GROUP BY 
                l.id_locacao, 
                l.data_locacao, 
                l.data_vencimento, 
                l.status,
                l.valor_frete,
                c.nome_razao_social, 
                c.cpf_cnpj,
                p.meio_pagamento
            ORDER BY l.id_locacao DESC;
        """
        cur.execute(query)
        linhas = cur.fetchall()

        resultado = []
        for row in linhas:
            item = dict(row)
            item["id_locacao"] = int(item["id_locacao"])
            item["data_locacao"] = str(item["data_locacao"]) if item.get("data_locacao") else None
            item["data_vencimento"] = str(item["data_vencimento"]) if item.get("data_vencimento") else None
            item["valor_total"] = float(item["valor_total"]) if item.get("valor_total") is not None else 0.0
            item["total_itens"] = int(item["total_itens"])
            item["status"] = str(item.get("status") or "Ativo")
            resultado.append(item)

        return resultado
    except Exception as e:
        print("ERRO AO BUSCAR LOCAÇÕES:", e)
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cur.close()
        conn.close()


@router.post("/", status_code=status.HTTP_201_CREATED)
def criar_locacao(dados: LocacaoCreate):
    conn = get_db_connection()
    cur = conn.cursor()
    try:
        # 1. Inserir Locação
        query_locacao = """
            INSERT INTO locacoes (
                id_cliente, id_filial, data_locacao, data_vencimento, 
                valor_frete, bairro_entrega, endereco_entrega
            ) VALUES (%s, %s, %s, %s, %s, %s, %s)
            RETURNING id_locacao;
        """
        cur.execute(query_locacao, (
            dados.id_cliente, dados.id_filial, dados.data_locacao, dados.data_vencimento,
            dados.valor_frete, dados.bairro_entrega, dados.endereco_entrega
        ))
        id_locacao = cur.fetchone()["id_locacao"]

        # 2. Inserir Itens na tabela equipamentos_locacao
        query_item = """
            INSERT INTO equipamentos_locacao (
                id_locacao, id_equipamentos, quantidade, valor_aplicado
            ) VALUES (%s, %s, %s, %s);
        """
        for item in dados.itens:
            cur.execute(query_item, (
                id_locacao, item.id_equipamentos, item.quantidade, item.valor_aplicado
            ))

        # 3. Registrar Pagamento
        query_pagamento = """
            INSERT INTO pagamentos_locacao (
                id_locacao, meio_pagamento, data_vencimento, status_pagamento
            ) VALUES (%s, %s::meio_pagamento_enum, %s, 'Pendente');
        """
        cur.execute(query_pagamento, (
            id_locacao, dados.meio_pagamento, dados.data_vencimento
        ))

        conn.commit()
        return {"id_locacao": id_locacao, "mensagem": "Locação criada com sucesso!"}
    except Exception as e:
        conn.rollback()
        print("ERRO AO CRIAR LOCAÇÃO:", e)
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cur.close()
        conn.close()


@router.get("/sugestoes/")
def sugestoes_locacoes(termo: str = ""):
    termo = termo.strip()
    if len(termo) < 2:
        return []

    conn = get_db_connection()
    cur = conn.cursor()
    try:
        id_busca = None
        apenas_num = "".join(filter(str.isdigit, termo))
        if apenas_num:
            id_busca = int(apenas_num)

        query = """
            SELECT 
                l.id_locacao,
                l.status::text AS status,
                c.nome_razao_social AS cliente_nome,
                c.cpf_cnpj AS cliente_cpf
            FROM locacoes l
            INNER JOIN clientes c ON l.id_cliente = c.id_cliente
            WHERE (%s::int IS NOT NULL AND l.id_locacao = %s)
               OR c.cpf_cnpj ILIKE %s
               OR c.nome_razao_social ILIKE %s
            ORDER BY l.id_locacao DESC
            LIMIT 6;
        """
        termo_like = f"%{termo}%"
        cur.execute(query, (id_busca, id_busca, termo_like, termo_like))
        registros = cur.fetchall()

        return [
            {
                "id_locacao": r["id_locacao"],
                "codigo": f"LOC-{str(r['id_locacao']).zfill(6)}",
                "cliente": r["cliente_nome"],
                "cpf_cnpj": r["cliente_cpf"],
                "status": r["status"]
            }
            for r in registros
        ]
    except Exception as e:
        print("ERRO AO BUSCAR SUGESTÕES:", e)
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cur.close()
        conn.close()


@router.get("/detalhes/{termo}")
def obter_detalhes_devolucao(termo: str):
    conn = get_db_connection()
    cur = conn.cursor()
    try:
        id_busca = None
        apenas_num = "".join(filter(str.isdigit, termo))
        if apenas_num:
            id_busca = int(apenas_num)

        query_locacao = """
            SELECT 
                l.id_locacao,
                l.data_locacao,
                l.data_vencimento,
                l.status::text AS status,
                c.nome_razao_social AS cliente_nome,
                c.cpf_cnpj AS cliente_cpf
            FROM locacoes l
            INNER JOIN clientes c ON l.id_cliente = c.id_cliente
            WHERE (%s::int IS NOT NULL AND l.id_locacao = %s)
               OR c.cpf_cnpj ILIKE %s
               OR c.nome_razao_social ILIKE %s
            ORDER BY l.id_locacao DESC
            LIMIT 1;
        """
        termo_like = f"%{termo}%"
        cur.execute(query_locacao, (id_busca, id_busca, termo_like, termo_like))
        locacao = cur.fetchone()

        if not locacao:
            raise HTTPException(status_code=404, detail="Nenhum contrato ativo encontrado com este termo.")

        locacao_dict = dict(locacao)
        id_locacao = locacao_dict["id_locacao"]

        # Busca equipamentos considerando o histórico já devolvido
        query_itens = """
            SELECT 
                e.id_equipamento,
                e.nome,
                el.quantidade AS qtd_alugada,
                COALESCE(el.quantidade_devolvida, 0) AS qtd_ja_devolvida
            FROM equipamentos_locacao el
            INNER JOIN equipamentos e ON el.id_equipamentos = e.id_equipamento
            WHERE el.id_locacao = %s;
        """
        cur.execute(query_itens, (id_locacao,))
        itens = cur.fetchall()

        lista_equipamentos = []
        for i in itens:
            qtd_alugada = int(i["qtd_alugada"])
            qtd_ja_devolvida = int(i["qtd_ja_devolvida"])
            saldo_restante = max(0, qtd_alugada - qtd_ja_devolvida)

            lista_equipamentos.append({
                "id": str(i["id_equipamento"]).zfill(5),
                "id_equipamento": i["id_equipamento"],
                "nome": i["nome"],
                "qtdAlugada": qtd_alugada,
                "qtdJaDevolvida": qtd_ja_devolvida,
                "qtdAtualDevolver": saldo_restante,
                "estadoItem": "Normal"
            })

        return {
            "contrato": {
                "id_locacao": id_locacao,
                "cliente": locacao_dict["cliente_nome"],
                "cpf_cnpj": locacao_dict["cliente_cpf"],
                "data_locacao": str(locacao_dict["data_locacao"]),
                "data_vencimento": str(locacao_dict["data_vencimento"]),
                "status": locacao_dict["status"]
            },
            "equipamentos": lista_equipamentos
        }
    except HTTPException:
        raise
    except Exception as e:
        print("ERRO AO BUSCAR CONTRATO:", e)
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cur.close()
        conn.close()


@router.post("/confirmar-devolucao")
def confirmar_devolucao(dados: DevolucaoRequest):
    conn = get_db_connection()
    cur = conn.cursor()
    try:
        hoje = date.today()

        # 1. Atualiza as quantidades devolvidas e o status do equipamento
        for item in dados.itens:
            if item.quantidade_devolvida > 0:
                # Incrementa o total devolvido na tabela associativa
                cur.execute(
                    """
                    UPDATE equipamentos_locacao
                    SET quantidade_devolvida = COALESCE(quantidade_devolvida, 0) + %s
                    WHERE id_locacao = %s AND id_equipamentos = %s;
                    """,
                    (item.quantidade_devolvida, dados.id_locacao, item.id_equipamento)
                )

                # Se o item retornou danificado vai para Manutenção, senão volta para Disponivel
                if item.estado == 'Danificado':
                    cur.execute(
                        """
                        UPDATE equipamentos 
                        SET status = enum_last(NULL::status_equipamento_enum)
                        WHERE id_equipamento = %s;
                        """,
                        (item.id_equipamento,)
                    )
                else:
                    cur.execute(
                        """
                        UPDATE equipamentos 
                        SET status = enum_first(NULL::status_equipamento_enum)
                        WHERE id_equipamento = %s;
                        """,
                        (item.id_equipamento,)
                    )

        # 2. Verifica se ainda resta algum item pendente em toda a locação
        cur.execute(
            """
            SELECT COALESCE(SUM(quantidade - COALESCE(quantidade_devolvida, 0)), 0) AS total_pendente
            FROM equipamentos_locacao
            WHERE id_locacao = %s;
            """,
            (dados.id_locacao,)
        )
        res_pendente = cur.fetchone()
        total_pendente = int(res_pendente["total_pendente"]) if res_pendente else 0

        # 3. Só finaliza o contrato se tudo foi devolvido
        if total_pendente == 0:
            cur.execute(
                """
                UPDATE locacoes 
                SET data_devolucao_real = %s,
                    status = 'Finalizada'::status_locacao_enum
                WHERE id_locacao = %s;
                """,
                (hoje, dados.id_locacao)
            )
            msg = "Devolução total concluída e contrato finalizado!"
        else:
            msg = f"Devolução parcial registrada com sucesso! Ainda restam {total_pendente} item(ns) pendente(s)."

        conn.commit()
        return {"mensagem": msg, "total_pendente": total_pendente}
    except Exception as e:
        conn.rollback()
        print("ERRO NA DEVOLUÇÃO:", e)
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cur.close()
        conn.close()