from fastapi import APIRouter, HTTPException
from database import get_db_connection
from pydantic import BaseModel
from typing import Optional
from datetime import date

router = APIRouter(prefix="/api/financeiro", tags=["Financeiro"])

class DarBaixaRequest(BaseModel):
    id_pagamento: Optional[int] = 0
    id_locacao: int
    valor_pago: float
    desconto_aplicado: Optional[float] = 0.0
    multa_cobrada: Optional[float] = 0.0

@router.get("/")
def listar_lancamentos():
    conn = get_db_connection()
    cur = conn.cursor()
    try:
        query = """
            SELECT 
                COALESCE(p.id, 0) AS id_pagamento,
                l.id_locacao,
                c.nome_razao_social AS cliente_nome,
                c.cpf_cnpj AS cliente_cpf,
                l.data_vencimento,
                p.data_pagamento,
                COALESCE(p.meio_pagamento::text, 'Pix') AS meio_pagamento,
                COALESCE(p.status_pagamento::text, 'Pendente') AS status_pagamento,
                p.valor_pago,
                COALESCE(sub.valor_itens, 0) + COALESCE(l.valor_frete, 0) AS valor_total_contrato
            FROM locacoes l
            INNER JOIN clientes c ON l.id_cliente = c.id_cliente
            LEFT JOIN pagamentos_locacao p ON l.id_locacao = p.id_locacao
            LEFT JOIN (
                SELECT 
                    id_locacao, 
                    SUM(COALESCE(quantidade, 0) * COALESCE(valor_aplicado, 0)) AS valor_itens
                FROM equipamentos_locacao
                GROUP BY id_locacao
            ) sub ON l.id_locacao = sub.id_locacao
            ORDER BY l.id_locacao DESC;
        """
        cur.execute(query)
        linhas = cur.fetchall()

        hoje = date.today()
        resultado = []

        for row in linhas:
            item = dict(row)
            data_venc = item.get("data_vencimento")
            status_banco = str(item.get("status_pagamento") or "Pendente")

            if status_banco.lower() in ["pago", "concluido"]:
                status_real = "Pago"
                badge_extra = None
            elif data_venc and data_venc < hoje:
                status_real = "Atrasado"
                dias_atraso = (hoje - data_venc).days
                badge_extra = f"{dias_atraso} dia{'s' if dias_atraso > 1 else ''}"
            else:
                status_real = "Pendente"
                badge_extra = None

            valor_contrato = float(item["valor_total_contrato"] or 0.0)
            if status_real == "Pago" and item.get("valor_pago") is not None and float(item["valor_pago"]) > 0:
                valor_exibicao = float(item["valor_pago"])
            else:
                valor_exibicao = valor_contrato

            resultado.append({
                "id_pagamento": int(item["id_pagamento"]),
                "id_locacao": int(item["id_locacao"]),
                "codigo": f"LOC-{str(item['id_locacao']).zfill(6)}",
                "cliente": item["cliente_nome"],
                "cpf": item["cliente_cpf"],
                "vencimento": str(data_venc) if data_venc else None,
                "valor_parcela": valor_exibicao,
                "forma_pagamento": item["meio_pagamento"] or "Pix",
                "status": status_real,
                "badge_extra": badge_extra
            })

        return resultado
    except Exception as e:
        print("ERRO AO BUSCAR FINANCEIRO:", e)
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cur.close()
        conn.close()


@router.post("/dar-baixa")
@router.post("/dar-baixa/")
def confirmar_baixa(dados: DarBaixaRequest):
    conn = get_db_connection()
    cur = conn.cursor()
    try:
        hoje = date.today()

        # 1. Obtém dinamicamente o valor de 'Pago' do enum no banco
        cur.execute("""
            SELECT e.enumlabel 
            FROM pg_enum e
            JOIN pg_type t ON e.enumtypid = t.oid
            WHERE t.typname = 'status_pagamento_enum'
            ORDER BY (e.enumlabel ILIKE 'pag%%' OR e.enumlabel ILIKE 'concl%%') DESC
            LIMIT 1;
        """)
        row_enum = cur.fetchone()
        status_pago = row_enum["enumlabel"] if row_enum else "Pago"

        # 2. Verifica se a locação já tem registro de pagamento
        cur.execute(
            "SELECT id FROM pagamentos_locacao WHERE id_locacao = %s LIMIT 1;",
            (dados.id_locacao,)
        )
        pagamento_existente = cur.fetchone()

        if pagamento_existente:
            cur.execute(
                """
                UPDATE pagamentos_locacao 
                SET valor_pago = %s,
                    data_pagamento = %s,
                    status_pagamento = %s::status_pagamento_enum
                WHERE id = %s;
                """,
                (dados.valor_pago, hoje, status_pago, pagamento_existente["id"])
            )
        else:
            cur.execute(
                """
                INSERT INTO pagamentos_locacao (
                    id_locacao, valor_pago, data_pagamento, status_pagamento, meio_pagamento
                ) VALUES (
                    %s, %s, %s, %s::status_pagamento_enum, enum_first(NULL::meio_pagamento_enum)
                );
                """,
                (dados.id_locacao, dados.valor_pago, hoje, status_pago)
            )

        conn.commit()
        return {"mensagem": "Pagamento confirmado com sucesso!"}
    except Exception as e:
        conn.rollback()
        print("ERRO AO DAR BAIXA NO PAGAMENTO:", e)
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cur.close()
        conn.close()