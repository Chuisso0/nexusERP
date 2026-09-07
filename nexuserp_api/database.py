# Conexão com o PostgreSQL

import psycopg2
from psycopg2.extras import RealDictCursor
from fastapi import HTTPException, status

DB_CONFIG = {
    "host": "localhost",
    "database": "nexuserp_db",
    "user": "postgres",
    "password": "123",  # Substitua pela sua senha
    "port": 5432
}

def get_db_connection():
    try:
        return psycopg2.connect(**DB_CONFIG, cursor_factory=RealDictCursor)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Erro de conexão com o banco de dados: {str(e)}"
        )