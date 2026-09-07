from fastapi import APIRouter, HTTPException, status
from database import get_db_connection
from schemas import ClienteCreate

router = APIRouter(prefix="/api/clientes", tags=["Clientes"])

@router.get("/")
def listar_clientes():
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("SELECT * FROM clientes ORDER BY id_cliente DESC;")
    clientes = cur.fetchall()
    cur.close()
    conn.close()
    return clientes

@router.post("/", status_code=status.HTTP_201_CREATED)
def criar_cliente(cliente: ClienteCreate):
    conn = get_db_connection()
    cur = conn.cursor()
    try:
        query = """
            INSERT INTO clientes (
                tipo_pessoa, nome_razao_social, cpf_cnpj, rg_ie, 
                data_nascimento, telefone, telefone_2, email, 
                cep, endereco, bairro, estado
            )
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            RETURNING *;
        """
        cur.execute(query, (
            cliente.tipo_pessoa, cliente.nome_razao_social, cliente.cpf_cnpj,
            cliente.rg_ie, cliente.data_nascimento, cliente.telefone,
            cliente.telefone_2, cliente.email, cliente.cep, cliente.endereco,
            cliente.bairro, cliente.estado
        ))
        novo_cliente = cur.fetchone()
        conn.commit()
        return novo_cliente
    except Exception as e:
        conn.rollback()
        raise HTTPException(status_code=400, detail=str(e))
    finally:
        cur.close()
        conn.close()