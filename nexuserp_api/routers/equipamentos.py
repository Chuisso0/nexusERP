from fastapi import APIRouter, HTTPException, status
from database import get_db_connection
from schemas import EquipamentoCreate
from typing import Optional
import re

router = APIRouter(prefix="/api/equipamentos", tags=["Equipamentos"])

from fastapi import APIRouter, HTTPException, status
from typing import Optional
from database import get_db_connection
from schemas import EquipamentoCreate

router = APIRouter(prefix="/api/equipamentos", tags=["Equipamentos"])

@router.get("/")
def listar_equipamentos(busca: Optional[str] = None, apenas_modelos: bool = False):
    conn = get_db_connection()
    cur = conn.cursor()
    try:
        if apenas_modelos:
            if busca:
                query = """
                    SELECT DISTINCT ON (nome_base)
                        TRIM(REGEXP_REPLACE(nome, '\\s*\\(#\\d+\\)', '')) AS nome_base,
                        valor,
                        descricao
                    FROM equipamentos
                    WHERE nome ILIKE %s
                    LIMIT 8;
                """
                cur.execute(query, (f"%{busca}%",))
            else:
                query = """
                    SELECT DISTINCT ON (nome_base)
                        TRIM(REGEXP_REPLACE(nome, '\\s*\\(#\\d+\\)', '')) AS nome_base,
                        valor,
                        descricao
                    FROM equipamentos
                    LIMIT 8;
                """
                cur.execute(query)

            resultados = cur.fetchall()
            return [{"nome": r["nome_base"], "valor": float(r["valor"]), "descricao": r["descricao"]} for r in resultados]

        if busca:
            query = """
                SELECT * FROM equipamentos 
                WHERE nome ILIKE %s
                ORDER BY 
                    CASE WHEN status = 'Disponível' THEN 1 ELSE 2 END,
                    nome ASC
                LIMIT 8;
            """
            cur.execute(query, (f"%{busca}%",))
        else:
            query = """
                SELECT * FROM equipamentos 
                ORDER BY 
                    CASE WHEN status = 'Disponível' THEN 1 ELSE 2 END,
                    nome ASC;
            """
            cur.execute(query)

        return cur.fetchall()
    except Exception as e:
        print(f"Erro na busca: {e}")
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cur.close()
        conn.close()

@router.post("/", status_code=status.HTTP_201_CREATED)
def cadastrar_equipamento(item: EquipamentoCreate):
    conn = get_db_connection()
    cur = conn.cursor()
    try:
        # ====================================================================
        # CASO 1: CRIAR COMO ITENS INDIVIDUAIS (Marcado)
        # Cria linhas separadas com numeração serial (#01, #02, etc.)
        # ====================================================================
        if item.criar_como_individual:
            query_busca = """
                SELECT nome FROM equipamentos 
                WHERE (nome = %s OR nome LIKE %s) AND id_filial = %s;
            """
            cur.execute(query_busca, (item.nome, f"{item.nome} (#%", item.id_filial))
            registros = cur.fetchall()

            maior_numero = 0
            for r in registros:
                match = re.search(r'\(#(\d+)\)', r["nome"])
                if match:
                    num = int(match.group(1))
                    if num > maior_numero:
                        maior_numero = num
                elif r["nome"] == item.nome and maior_numero == 0:
                    maior_numero = 1

            criados = []
            for i in range(1, item.quantidade + 1):
                proximo_numero = maior_numero + i
                nome_formatado = f"{item.nome} (#{proximo_numero:02d})"

                query_insert = """
                    INSERT INTO equipamentos (nome, valor, status, quantidade, id_filial, descricao)
                    VALUES (%s, %s, 'Disponível', 1, %s, %s)
                    RETURNING *;
                """
                cur.execute(query_insert, (nome_formatado, item.valor, item.id_filial, item.descricao))
                criados.append(cur.fetchone())

            conn.commit()
            return {"mensagem": f"{len(criados)} novos itens individuais gerados", "itens": criados}

        # ====================================================================
        # CASO 2: CONTROLE POR LOTE / SALDO GERAL (Desmarcado)
        # Se já existe, SOMA ao estoque. Se não, cria uma linha nova.
        # ====================================================================
        query_existente = """
            SELECT id_equipamento, quantidade 
            FROM equipamentos 
            WHERE nome = %s AND id_filial = %s;
        """
        cur.execute(query_existente, (item.nome, item.id_filial))
        existente = cur.fetchone()

        if existente:
            # Produto já existe: apenas soma a quantidade e atualiza valor/descrição
            query_update = """
                UPDATE equipamentos 
                SET quantidade = quantidade + %s,
                    valor = %s,
                    descricao = COALESCE(%s, descricao)
                WHERE id_equipamento = %s
                RETURNING *;
            """
            cur.execute(query_update, (
                item.quantidade,
                item.valor,
                item.descricao,
                existente["id_equipamento"]
            ))
            item_atualizado = cur.fetchone()
            conn.commit()
            return {
                "mensagem": f"Estoque atualizado! Nova quantidade total: {item_atualizado['quantidade']}",
                "item": item_atualizado
            }

        # Se não existe ainda, faz o insert inicial
        query_insert = """
            INSERT INTO equipamentos (nome, valor, status, quantidade, id_filial, descricao)
            VALUES (%s, %s, 'Disponível', %s, %s, %s)
            RETURNING *;
        """
        cur.execute(query_insert, (item.nome, item.valor, item.quantidade, item.id_filial, item.descricao))
        novo_item = cur.fetchone()
        conn.commit()
        return novo_item

    except Exception as e:
        conn.rollback()
        raise HTTPException(status_code=400, detail=f"Erro ao salvar equipamento: {str(e)}")
    finally:
        cur.close()
        conn.close()