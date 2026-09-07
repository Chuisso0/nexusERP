# Ponto de entrada (apenas junta os routers e CORS)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import clientes, equipamentos, locacoes, financeiros

app = FastAPI(title="NexusERP API", version="1.0.0")

# CORS para o React
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Conectando os módulos
app.include_router(clientes.router)
app.include_router(equipamentos.router)
app.include_router(locacoes.router)
app.include_router(financeiros.router)

@app.get("/")
def raiz():
    return {"status": "NexusERP API ativa"}