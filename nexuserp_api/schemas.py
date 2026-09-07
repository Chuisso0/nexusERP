# Modelos Pydantic (validação de dados de entrada)

from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import date
from decimal import Decimal

class ClienteCreate(BaseModel):
    tipo_pessoa: str = Field(default="PF", description="'PF' ou 'PJ'")
    nome_razao_social: str
    cpf_cnpj: str
    rg_ie: Optional[str] = None
    data_nascimento: Optional[date] = None
    telefone: str
    telefone_2: Optional[str] = None
    email: Optional[str] = None
    cep: Optional[str] = None
    endereco: Optional[str] = None
    bairro: Optional[str] = None
    estado: Optional[str] = "RJ"

class EquipamentoCreate(BaseModel):
    nome: str
    valor: Decimal
    quantidade: int = 1
    id_filial: int = 1
    descricao: Optional[str] = None
    criar_como_individual: bool = False

class ItemLocacaoSchema(BaseModel):
    id_equipamentos: int
    valor_aplicado: Decimal
    quantidade: int = 1

class LocacaoCreate(BaseModel):
    id_cliente: int
    id_filial: int = 1
    data_locacao: date
    data_vencimento: date
    valor_frete: Decimal = Decimal("0.00")
    bairro_entrega: Optional[str] = None
    endereco_entrega: Optional[str] = None
    itens: List[ItemLocacaoSchema]
    meio_pagamento: str = "Pix"