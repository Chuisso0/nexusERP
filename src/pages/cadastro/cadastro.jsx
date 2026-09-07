import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
    FileText,
    Box,
    Plus,
    Trash2,
    Check,
    Copy,
    Download,
    Home,
    PlusCircle,
    User,
    DollarSign,
    Calendar as CalendarIcon,
    X
} from "lucide-react";

// LISTA DE CLIENTES MOCKADOS PARA O AUTOCOMPLETE
const clientesMock = [
    { id: 1, nome: "Joao da Silva Santos", doc: "000.***.***-37", estado: "RJ", bairro: "Santa Cruz" },
    { id: 2, nome: "Joao da Silva Correa", doc: "000.***.***-85", estado: "RJ", bairro: "Campo Grande" },
    { id: 3, nome: "Joao da Silva de Souza", doc: "110.***.***-35", estado: "RJ", bairro: "Bangu" },
    { id: 4, nome: "Joao da Silva Americo", doc: "284.***.***-01", estado: "RJ", bairro: "Realengo" },
    { id: 5, nome: "Joao da Silva Moraes", doc: "587.***.***-00", estado: "RJ", bairro: "Centro" }
];

// LISTA DE PRODUTOS MOCKADOS PARA O MODAL
const produtosMock = [
    { id: 1, nome: "Betoneira 400L 220v 2CV", valorBase: 450.00 },
    { id: 2, nome: "Betoneira 150L 220v 2CV", valorBase: 320.00 },
    { id: 3, nome: "Martelete 30Kg", valorBase: 180.00 },
    { id: 4, nome: "Andaime Tubular 1,5m", valorBase: 60.00 },
    { id: 5, nome: "Compactador de Solo", valorBase: 250.00 }
];

export default function NovaLocacao() {
    // ESTADO DO FLUXO (1 = Formulário, 2 = Tela de Sucesso)
    const [etapa, setEtapa] = useState(1);

    // DADOS DO CLIENTE
    const [buscaCliente, setBuscaCliente] = useState("");
    const [clienteSelecionado, setClienteSelecionado] = useState(null);
    const [dropdownClienteAberto, setDropdownClienteAberto] = useState(false);

    // DADOS DO CONTRATO
    const [dataLocacao, setDataLocacao] = useState("2026-05-12");
    const [periodo, setPeriodo] = useState("1 Mês");
    const [meioPagamento, setMeioPagamento] = useState("Pix");
    const [bairroEntrega, setBairroEntrega] = useState("");
    const [responsavelRetirada, setResponsavelRetirada] = useState("");
    const [observacao, setObservacao] = useState("");
    const [valorFrete, setValorFrete] = useState("");

    // LISTA DE EQUIPAMENTOS ADICIONADOS
    const [equipamentos, setEquipamentos] = useState([]);

    // ESTADOS DO MODAL DE ADICIONAR EQUIPAMENTO
    const [modalEquipAberto, setModalEquipAberto] = useState(false);
    const [buscaEquip, setBuscaEquip] = useState("");
    const [dropdownEquipAberto, setDropdownEquipAberto] = useState(false);
    const [equipSelecionado, setEquipSelecionado] = useState(null);
    const [qtdEquip, setQtdEquip] = useState(1);
    const [valorUnit, setValorUnit] = useState(0);
    const [descontoEquip, setDescontoEquip] = useState(0);

    // DADOS GERADOS NA FINALIZAÇÃO
    const [contratoFinal, setContratoFinal] = useState(null);
    const [copiado, setCopiado] = useState(false);

    // FILTRO DE CLIENTES
    const clientesFiltrados = clientesMock.filter((c) =>
        c.nome.toLowerCase().includes(buscaCliente.toLowerCase())
    );

    // FILTRO DE PRODUTOS NO MODAL
    const produtosFiltrados = produtosMock.filter((p) =>
        p.nome.toLowerCase().includes(buscaEquip.toLowerCase())
    );

    // SELECIONAR CLIENTE
    const handleSelecionarCliente = (cliente) => {
        setClienteSelecionado(cliente);
        setBuscaCliente(cliente.nome);
        setDropdownClienteAberto(false);
    };

    // SELECIONAR PRODUTO NO MODAL
    const handleSelecionarProduto = (produto) => {
        setEquipSelecionado(produto);
        setBuscaEquip(produto.nome);
        setValorUnit(produto.valorBase);
        setDropdownEquipAberto(false);
    };

    // CÁLCULO TOTAL DO ITEM NO MODAL
    const valorTotalItemModal = (valorUnit * qtdEquip) * (1 - (Number(descontoEquip) || 0) / 100);

    // ADICIONAR ITEM NA LISTA
    const handleAdicionarItem = (e) => {
        e.preventDefault();
        if (!buscaEquip) return;

        const novoItem = {
            id: Date.now(),
            nome: buscaEquip,
            unidades: Number(qtdEquip) || 1,
            valor: valorTotalItemModal
        };

        setEquipamentos((prev) => [...prev, novoItem]);
        setModalEquipAberto(false);
        // Reset modal
        setBuscaEquip("");
        setEquipSelecionado(null);
        setQtdEquip(1);
        setValorUnit(0);
        setDescontoEquip(0);
    };

    // REMOVER ITEM
    const handleRemoverItem = (id) => {
        setEquipamentos((prev) => prev.filter((item) => item.id !== id));
    };

    // SOMA TOTAL DOS EQUIPAMENTOS
    const totalEquipamentos = equipamentos.reduce((acc, item) => acc + item.valor, 0);

    // FINALIZAR CONTRATO
    const handleGerarContrato = () => {
        if (!clienteSelecionado) {
            alert("Por favor, selecione um cliente cadastrado.");
            return;
        }
        if (equipamentos.length === 0) {
            alert("Adicione pelo menos um equipamento ao contrato.");
            return;
        }

        setContratoFinal({
            id: "LOC-000001",
            cliente: clienteSelecionado.nome,
            valorTotal: totalEquipamentos + (Number(valorFrete) || 0),
            vencimento: "12/06/2026",
            diaSemana: "Sexta-Feira"
        });

        setEtapa(2);
    };

    // COPIAR ID
    const handleCopiarId = () => {
        if (contratoFinal) {
            navigator.clipboard.writeText(contratoFinal.id);
            setCopiado(true);
            setTimeout(() => setCopiado(false), 2000);
        }
    };

    // REINICIAR FORMULÁRIO
    const handleReset = () => {
        setEtapa(1);
        setClienteSelecionado(null);
        setBuscaCliente("");
        setEquipamentos([]);
        setValorFrete("");
        setObservacao("");
        setResponsavelRetirada("");
        setBairroEntrega("");
    };

    return (
        <div className="w-full max-w-full p-4 lg:p-6 animate-fade-in text-slate-800">

            {/* CABEÇALHO DO MÓDULO */}
            <div id="header" className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-slate-900 text-2xl lg:text-3xl font-bold tracking-tight">
                        Gerar Contrato de Locação
                    </h1>
                    <p className="text-slate-400 text-xs font-bold tracking-wider uppercase mt-0.5">
                        GERAR NOVO CONTRATO DE LOCAÇÃO NO SISTEMA
                    </p>
                </div>
            </div>

            {/* ========================================================================= */}
            {/* ETAPA 1: FORMULÁRIO COMPLETO */}
            {/* ========================================================================= */}
            {etapa === 1 && (
                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 lg:p-8 flex flex-col gap-6 relative">

                    {/* TOPO DO CARD */}
                    <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 bg-purple-600 text-white rounded-2xl flex items-center justify-center shadow-sm shadow-purple-200 shrink-0">
                            <FileText size={22} strokeWidth={2.2} />
                        </div>
                        <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                            Geração de Contrato de Locação
                        </h2>
                    </div>

                    {/* BLOC 1: IDENTIFICAÇÃO DO CLIENTE */}
                    <div className="flex flex-col gap-2">
                        <span className="text-xs font-bold text-slate-700">Identificação do Cliente:</span>

                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">

                            {/* Nome / Razão Social com Autocomplete */}
                            <div className="sm:col-span-6 relative">
                                <label className="text-[11px] font-bold text-slate-600">Nome/Razão Social:</label>
                                <input
                                    type="text"
                                    value={buscaCliente}
                                    onChange={(e) => {
                                        setBuscaCliente(e.target.value);
                                        setDropdownClienteAberto(true);
                                        if (clienteSelecionado && e.target.value !== clienteSelecionado.nome) {
                                            setClienteSelecionado(null);
                                        }
                                    }}
                                    onFocus={() => setDropdownClienteAberto(true)}
                                    placeholder="Digite para buscar..."
                                    className={`w-full mt-1 px-3 py-2 border rounded-xl text-xs font-bold outline-none transition-all ${clienteSelecionado
                                            ? "bg-slate-100 border-slate-200 text-slate-800"
                                            : "bg-white border-slate-200 focus:border-purple-600 shadow-xs"
                                        }`}
                                />

                                {/* Dropdown de Clientes */}
                                {dropdownClienteAberto && buscaCliente && !clienteSelecionado && (
                                    <div className="absolute left-0 top-full mt-1 w-full bg-slate-200/95 backdrop-blur-md rounded-xl shadow-xl border border-slate-300 z-50 overflow-hidden divide-y divide-slate-300/60 max-h-56 overflow-y-auto">
                                        {clientesFiltrados.length > 0 ? (
                                            clientesFiltrados.map((c) => (
                                                <button
                                                    key={c.id}
                                                    type="button"
                                                    onClick={() => handleSelecionarCliente(c)}
                                                    className="w-full px-3.5 py-2.5 text-left hover:bg-slate-300/80 transition-all cursor-pointer flex flex-col"
                                                >
                                                    <span className="text-xs font-bold text-slate-900">{c.nome}</span>
                                                    <span className="text-[10px] text-slate-600 font-medium">CPF/CNPJ : {c.doc}</span>
                                                </button>
                                            ))
                                        ) : (
                                            <div className="p-3 text-xs text-slate-500 text-center font-medium">
                                                Nenhum cliente encontrado
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* CPF / CNPJ (Preenchido automático) */}
                            <div className="sm:col-span-2">
                                <label className="text-[11px] font-bold text-slate-600">CPF / CNPJ:</label>
                                <input
                                    type="text"
                                    disabled
                                    value={clienteSelecionado ? clienteSelecionado.doc : ""}
                                    className="w-full mt-1 px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-slate-600 font-bold text-xs outline-none cursor-not-allowed"
                                />
                            </div>

                            {/* Estado (Preenchido automático) */}
                            <div className="sm:col-span-1">
                                <label className="text-[11px] font-bold text-slate-600">Estado:</label>
                                <input
                                    type="text"
                                    disabled
                                    value={clienteSelecionado ? clienteSelecionado.estado : ""}
                                    className="w-full mt-1 px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-slate-600 font-bold text-xs outline-none cursor-not-allowed text-center"
                                />
                            </div>

                            {/* Bairro (Preenchido automático) */}
                            <div className="sm:col-span-3">
                                <label className="text-[11px] font-bold text-slate-600">Bairro:</label>
                                <input
                                    type="text"
                                    disabled
                                    value={clienteSelecionado ? clienteSelecionado.bairro : ""}
                                    className="w-full mt-1 px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-slate-600 font-bold text-xs outline-none cursor-not-allowed"
                                />
                            </div>

                        </div>
                    </div>

                    {/* BLOCO 2: DETALHES DA LOCAÇÃO (LINHA 1) */}
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                        <div>
                            <label className="text-[11px] font-bold text-slate-600">Data da Locação:</label>
                            <input
                                type="date"
                                value={dataLocacao}
                                onChange={(e) => setDataLocacao(e.target.value)}
                                className="w-full mt-1 px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-purple-600 transition-all shadow-xs"
                            />
                        </div>

                        <div>
                            <label className="text-[11px] font-bold text-slate-600">Período da Locação:</label>
                            <select
                                value={periodo}
                                onChange={(e) => setPeriodo(e.target.value)}
                                className="w-full mt-1 px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-purple-600 transition-all shadow-xs cursor-pointer"
                            >
                                <option>1 Dia</option>
                                <option>1 Semana</option>
                                <option>1 Mês</option>
                            </select>
                        </div>

                        <div>
                            <label className="text-[11px] font-bold text-slate-600">Meio de Pagamento:</label>
                            <select
                                value={meioPagamento}
                                onChange={(e) => setMeioPagamento(e.target.value)}
                                className="w-full mt-1 px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-purple-600 transition-all shadow-xs cursor-pointer"
                            >
                                <option>Pix</option>
                                <option>Cartão de Crédito</option>
                                <option>Cartão de Débito</option>
                                <option>Dinheiro</option>
                            </select>
                        </div>

                        <div>
                            <label className="text-[11px] font-bold text-slate-600">Bairro da entrega:</label>
                            <input
                                type="text"
                                value={bairroEntrega}
                                onChange={(e) => setBairroEntrega(e.target.value)}
                                placeholder="Informe o bairro"
                                className="w-full mt-1 px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-purple-600 transition-all shadow-xs"
                            />
                        </div>
                    </div>

                    {/* BLOCO 3: DETALHES DA RETIRADA / VALORES (LINHA 2) */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                            <label className="text-[11px] font-bold text-slate-600">Responsável pela retirada:</label>
                            <input
                                type="text"
                                value={responsavelRetirada}
                                onChange={(e) => setResponsavelRetirada(e.target.value)}
                                placeholder="Nome do responsável"
                                className="w-full mt-1 px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-purple-600 transition-all shadow-xs"
                            />
                        </div>

                        <div>
                            <label className="text-[11px] font-bold text-slate-600">Observação:</label>
                            <input
                                type="text"
                                value={observacao}
                                onChange={(e) => setObservacao(e.target.value)}
                                placeholder="Instruções ou notas"
                                className="w-full mt-1 px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-purple-600 transition-all shadow-xs"
                            />
                        </div>

                        <div>
                            <label className="text-[11px] font-bold text-slate-600">Valor do Frete:</label>
                            <input
                                type="text"
                                value={valorFrete}
                                onChange={(e) => setValorFrete(e.target.value)}
                                placeholder="R$ 0,00"
                                className="w-full mt-1 px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-purple-600 transition-all shadow-xs"
                            />
                        </div>
                    </div>

                    {/* BLOCO 4: TABELA DE EQUIPAMENTOS */}
                    <div className="flex flex-col gap-1.5 mt-2">
                        <span className="text-[11px] font-bold text-slate-700">Equipamentos:</span>

                        <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                            <table className="w-full text-left border-collapse text-xs">
                                <thead>
                                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold text-[11px]">
                                        <th className="p-3 pl-4">Equipamentos:</th>
                                        <th className="p-3 text-center w-24">Unidades</th>
                                        <th className="p-3 text-right pr-4 w-32">Valor</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {equipamentos.length === 0 ? (
                                        <tr>
                                            <td colSpan={3} className="p-8 text-center bg-white">
                                                <div className="flex flex-col items-center justify-center gap-2">
                                                    <div className="text-purple-600">
                                                        <Box size={24} strokeWidth={1.8} />
                                                    </div>
                                                    <span className="text-xs text-slate-400 font-semibold">
                                                        Nenhum equipamento adicionado
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() => setModalEquipAberto(true)}
                                                        className="mt-1 px-4 py-2 border border-purple-600 text-purple-600 hover:bg-purple-50 font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
                                                    >
                                                        + Adicionar Equipamento
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ) : (
                                        <>
                                            {equipamentos.map((item) => (
                                                <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50/50 transition-all">
                                                    <td className="p-3 pl-4 font-bold text-slate-800">{item.nome}</td>
                                                    <td className="p-3 text-center font-bold text-slate-700">{item.unidades}</td>
                                                    <td className="p-3 text-right pr-4 font-bold text-slate-900">
                                                        <div className="flex items-center justify-end gap-2">
                                                            <span>R${item.valor.toFixed(2).replace(".", ",")}</span>
                                                            <button
                                                                type="button"
                                                                onClick={() => handleRemoverItem(item.id)}
                                                                className="text-slate-400 hover:text-rose-600 transition-all p-1"
                                                            >
                                                                <Trash2 size={15} />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                            {/* Botão de Adicionar mais itens na linha */}
                                            <tr>
                                                <td colSpan={3} className="p-2 pl-4 bg-slate-50/40">
                                                    <button
                                                        type="button"
                                                        onClick={() => setModalEquipAberto(true)}
                                                        className="text-purple-600 hover:text-purple-700 font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer"
                                                    >
                                                        <PlusCircle size={16} />
                                                        <span>Adicionar mais equipamento</span>
                                                    </button>
                                                </td>
                                            </tr>
                                        </>
                                    )}
                                </tbody>
                            </table>

                            {/* Rodapé do Total */}
                            {equipamentos.length > 0 && (
                                <div className="p-3 pr-4 bg-slate-50 border-t border-slate-200 flex justify-end items-center gap-2">
                                    <span className="text-xs font-bold text-slate-500 uppercase">Total:</span>
                                    <span className="text-sm font-extrabold text-slate-900">
                                        R${totalEquipamentos.toFixed(2).replace(".", ",")}
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* BOTÕES DE AÇÃO INFERIORES */}
                    <div className="flex items-center justify-end gap-3 mt-4 border-t border-slate-100 pt-4">
                        <Link
                            to="/"
                            className="px-8 py-2.5 bg-white border border-slate-300 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50 transition-all shadow-xs cursor-pointer text-center min-w-32"
                        >
                            Cancelar
                        </Link>

                        <button
                            type="button"
                            onClick={handleGerarContrato}
                            className="px-8 py-2.5 bg-purple-600 text-white font-bold text-xs rounded-xl hover:bg-purple-700 shadow-md shadow-purple-900/20 active:translate-y-px transition-all cursor-pointer min-w-36 text-center"
                        >
                            {equipamentos.length > 0 ? "Gerar Contrato" : "Continuar"}
                        </button>
                    </div>

                </div>
            )}

            {/* ========================================================================= */}
            {/* ETAPA 2: TELA DE SUCESSO (CONTRATO GERADO) */}
            {/* ========================================================================= */}
            {etapa === 2 && contratoFinal && (
                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-8 lg:p-12 flex flex-col items-center text-center animate-in zoom-in-95 duration-200">

                    {/* Ícone Verde de Sucesso */}
                    <div className="w-16 h-16 bg-lime-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-lime-200 mb-4">
                        <Check size={36} strokeWidth={3} />
                    </div>

                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                        Contrato Gerado com Sucesso
                    </h2>
                    <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mt-1 mb-8">
                        SUA LOCAÇÃO FOI REGISTRADA COM SUCESSO NO SISTEMA
                    </p>

                    {/* Card com Código do Recibo */}
                    <div className="w-full max-w-xl bg-purple-50/50 border border-purple-200/80 rounded-2xl p-5 flex items-center justify-center gap-4 mb-8">
                        <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center font-bold text-lg shrink-0">
                            #
                        </div>
                        <div className="flex flex-col text-left">
                            <span className="text-[11px] font-bold text-slate-700">ID da Locação (Código do Recibo)</span>
                            <span className="text-2xl font-black text-purple-600 tracking-wider">{contratoFinal.id}</span>
                        </div>
                        <button
                            type="button"
                            onClick={handleCopiarId}
                            className="p-2 text-slate-500 hover:text-purple-600 hover:bg-purple-100 rounded-xl transition-all cursor-pointer ml-2"
                            title="Copiar Código"
                        >
                            <Copy size={20} />
                        </button>
                        {copiado && <span className="text-[10px] text-emerald-600 font-bold">Copiado!</span>}
                    </div>

                    {/* Resumo da Locação */}
                    <div className="w-full max-w-3xl flex flex-col items-start gap-2 mb-8">
                        <span className="text-xs font-bold text-slate-800">Resumo da Locação</span>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 w-full">

                            {/* Cliente */}
                            <div className="p-4 bg-white border border-slate-200 rounded-2xl flex items-center gap-3 shadow-xs">
                                <div className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center shrink-0">
                                    <User size={18} />
                                </div>
                                <div className="flex flex-col text-left min-w-0">
                                    <span className="text-[10px] font-bold text-slate-400">Cliente</span>
                                    <span className="text-xs font-bold text-slate-900 truncate">{contratoFinal.cliente}</span>
                                </div>
                            </div>

                            {/* Valor Total */}
                            <div className="p-4 bg-white border border-slate-200 rounded-2xl flex items-center gap-3 shadow-xs">
                                <div className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center shrink-0">
                                    <DollarSign size={18} />
                                </div>
                                <div className="flex flex-col text-left min-w-0">
                                    <span className="text-[10px] font-bold text-slate-400">Valor Total</span>
                                    <span className="text-xs font-bold text-slate-900 truncate">
                                        R$ {contratoFinal.valorTotal.toFixed(2).replace(".", ",")}
                                    </span>
                                </div>
                            </div>

                            {/* Vencimento */}
                            <div className="p-4 bg-white border border-slate-200 rounded-2xl flex items-center gap-3 shadow-xs">
                                <div className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center shrink-0">
                                    <CalendarIcon size={18} />
                                </div>
                                <div className="flex flex-col text-left min-w-0">
                                    <span className="text-[10px] font-bold text-slate-400">Data de Vencimento</span>
                                    <span className="text-xs font-bold text-slate-900">{contratoFinal.vencimento}</span>
                                    <span className="text-[10px] text-slate-400 font-medium">[{contratoFinal.diaSemana}]</span>
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* Botões de Ação */}
                    <div className="flex flex-wrap items-center justify-center gap-3.5 w-full max-w-2xl mb-4">
                        <button
                            type="button"
                            className="flex-1 min-w-[200px] py-3 px-4 bg-white border border-purple-600 text-purple-600 rounded-2xl hover:bg-purple-50 transition-all font-bold text-xs flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                        >
                            <Download size={18} />
                            <div className="flex flex-col text-left">
                                <span>Baixar Contrato</span>
                                <span className="text-[9px] text-purple-400 font-normal">Arquivo PDF</span>
                            </div>
                        </button>

                        <button
                            type="button"
                            className="flex-1 min-w-[200px] py-3 px-4 bg-white border border-purple-600 text-purple-600 rounded-2xl hover:bg-purple-50 transition-all font-bold text-xs flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                        >
                            <Download size={18} />
                            <div className="flex flex-col text-left">
                                <span>Baixar Recibo</span>
                                <span className="text-[9px] text-purple-400 font-normal">Comprovante Financeiro</span>
                            </div>
                        </button>

                        <button
                            type="button"
                            onClick={handleReset}
                            className="flex-1 min-w-[200px] py-3 px-4 bg-purple-600 text-white rounded-2xl hover:bg-purple-700 transition-all font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-purple-900/20 cursor-pointer"
                        >
                            <Plus size={18} />
                            <div className="flex flex-col text-left">
                                <span>Nova Locação</span>
                                <span className="text-[9px] text-purple-200 font-normal">Iniciar Novo Atendimento</span>
                            </div>
                        </button>
                    </div>

                    {/* Voltar ao início */}
                    <Link
                        to="/"
                        className="px-6 py-2 bg-white border border-slate-200 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50 transition-all shadow-xs inline-flex items-center gap-2 mt-2"
                    >
                        <Home size={15} />
                        Voltar ao início
                    </Link>

                </div>
            )}

            {/* ========================================================================= */}
            {/* MODAL: ADICIONAR EQUIPAMENTO */}
            {/* ========================================================================= */}
            {modalEquipAberto && (
                <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
                    <div className="bg-white w-full max-w-xl rounded-2xl border border-slate-100 shadow-2xl p-6 md:p-8 flex flex-col gap-6 animate-in zoom-in-95 duration-150">

                        {/* Topo do Modal */}
                        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                            <div className="flex items-center gap-3.5">
                                <div className="w-12 h-12 bg-purple-600 text-white rounded-2xl flex items-center justify-center shadow-md shadow-purple-200 shrink-0">
                                    <Box size={24} strokeWidth={2.2} />
                                </div>
                                <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                                    Adicionar Equipamento
                                </h2>
                            </div>
                            <button
                                type="button"
                                onClick={() => setModalEquipAberto(false)}
                                className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all cursor-pointer"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Formulário do Modal */}
                        <form onSubmit={handleAdicionarItem} className="flex flex-col gap-4">

                            {/* Campo de Busca de Equipamento */}
                            <div className="relative">
                                <label className="text-xs font-bold text-slate-800">Equipamento</label>
                                <input
                                    type="text"
                                    value={buscaEquip}
                                    onChange={(e) => {
                                        setBuscaEquip(e.target.value);
                                        setDropdownEquipAberto(true);
                                    }}
                                    onFocus={() => setDropdownEquipAberto(true)}
                                    placeholder="Digite para buscar..."
                                    className="w-full mt-1 px-3 py-2 bg-white border border-slate-200 rounded-xl text-slate-800 font-bold text-sm outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/10 transition-all shadow-xs"
                                />

                                {/* Dropdown de Produtos */}
                                {dropdownEquipAberto && buscaEquip && (
                                    <div className="absolute left-0 top-full mt-1 w-full bg-slate-200/95 backdrop-blur-md rounded-xl shadow-xl border border-slate-300 z-50 overflow-hidden divide-y divide-slate-300/60 max-h-48 overflow-y-auto">
                                        {produtosFiltrados.length > 0 ? (
                                            produtosFiltrados.map((p) => (
                                                <button
                                                    key={p.id}
                                                    type="button"
                                                    onClick={() => handleSelecionarProduto(p)}
                                                    className="w-full px-3.5 py-2.5 text-left hover:bg-slate-300/80 transition-all cursor-pointer text-xs font-bold text-slate-900"
                                                >
                                                    {p.nome}
                                                </button>
                                            ))
                                        ) : (
                                            <div className="p-3 text-xs text-slate-500 text-center font-medium">
                                                Nenhum equipamento encontrado
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* Grid com Qtd, Valor Unit, Valor Total e Desconto */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                <div className="flex flex-col gap-1">
                                    <label className="text-[11px] font-bold text-slate-700">Quantidade</label>
                                    <input
                                        type="number"
                                        min="1"
                                        value={qtdEquip}
                                        onChange={(e) => setQtdEquip(e.target.value)}
                                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-slate-800 font-bold text-xs outline-none focus:border-purple-600 shadow-xs"
                                    />
                                </div>

                                <div className="flex flex-col gap-1">
                                    <label className="text-[11px] font-bold text-slate-700">Valor Unitário</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        value={valorUnit}
                                        onChange={(e) => setValorUnit(Number(e.target.value) || 0)}
                                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-slate-800 font-bold text-xs outline-none focus:border-purple-600 shadow-xs"
                                    />
                                </div>

                                <div className="flex flex-col gap-1">
                                    <label className="text-[11px] font-bold text-slate-700">Valor Total</label>
                                    <input
                                        type="text"
                                        disabled
                                        value={`R$ ${valorTotalItemModal.toFixed(2).replace(".", ",")}`}
                                        className="w-full px-3 py-2 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 font-bold text-xs outline-none cursor-not-allowed"
                                    />
                                </div>

                                <div className="flex flex-col gap-1">
                                    <label className="text-[11px] font-bold text-slate-700">Desconto (%)</label>
                                    <input
                                        type="number"
                                        min="0"
                                        max="100"
                                        value={descontoEquip}
                                        onChange={(e) => setDescontoEquip(e.target.value)}
                                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-slate-800 font-bold text-xs outline-none focus:border-purple-600 shadow-xs"
                                    />
                                </div>
                            </div>

                            {/* Botões do Modal */}
                            <div className="flex items-center justify-end gap-3 mt-4 border-t border-slate-100 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setModalEquipAberto(false)}
                                    className="px-6 py-2.5 bg-white border border-slate-300 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50 transition-all shadow-xs cursor-pointer min-w-28"
                                >
                                    Cancelar
                                </button>

                                <button
                                    type="submit"
                                    className="px-6 py-2.5 bg-purple-600 text-white font-bold text-xs rounded-xl hover:bg-purple-700 shadow-md shadow-purple-900/20 active:translate-y-px transition-all cursor-pointer min-w-32"
                                >
                                    Adicionar
                                </button>
                            </div>

                        </form>
                    </div>
                </div>
            )}

        </div>
    );
}