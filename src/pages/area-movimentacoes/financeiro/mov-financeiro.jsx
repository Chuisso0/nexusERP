import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
    ArrowLeft,
    Search,
    Calendar,
    Download,
    MoreVertical,
    CheckCircle2,
    FileText,
    RotateCcw,
    ChevronLeft,
    ChevronRight,
    ShoppingBag,
    Check,
    AlertTriangle,
    BarChart2,
    CreditCard,
    DollarSign,
    QrCode,
    X,
    Wallet,
    Loader2
} from "lucide-react";
import api from "../../../services/api";

// COMPONENTE DO MODAL DE DAR BAIXA
function ModalDarBaixa({ item, isOpen, onClose, onConfirmar }) {
    const [valorParcela, setValorParcela] = useState(0.0);
    const [multaAtraso, setMultaAtraso] = useState(0.0);
    const [desconto, setDesconto] = useState(0.0);
    const [valorTotal, setValorTotal] = useState(0.0);
    const [processando, setProcessando] = useState(false);

    useEffect(() => {
        if (item) {
            const baseValor = Number(item.valor_parcela) || 0;
            const baseMulta = item.status === "Atrasado" ? 50.0 : 0.0;

            setValorParcela(baseValor);
            setMultaAtraso(baseMulta);
            setDesconto(0.0);
            setValorTotal(baseValor + baseMulta);
        }
    }, [item, isOpen]);

    const handleDescontoChange = (e) => {
        const descVal = Number(e.target.value) || 0;
        setDesconto(descVal);
        setValorTotal(valorParcela + multaAtraso - descVal);
    };

    const handleMultaChange = (e) => {
        const multaVal = Number(e.target.value) || 0;
        setMultaAtraso(multaVal);
        setValorTotal(valorParcela + multaVal - desconto);
    };

    if (!isOpen || !item) return null;

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        try {
            setProcessando(true);
            await onConfirmar({
                id_pagamento: item.id_pagamento,
                id_locacao: item.id_locacao,
                valorFinal: valorTotal,
                descontoAplicado: desconto,
                multaCobrada: multaAtraso
            });
        } finally {
            setProcessando(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="bg-white w-full max-w-xl rounded-2xl border border-slate-100 shadow-2xl p-6 md:p-8 flex flex-col gap-6 animate-in zoom-in-95 duration-150">

                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div className="flex items-center gap-3.5">
                        <div className="w-12 h-12 bg-purple-600 text-white rounded-2xl flex items-center justify-center shadow-md shadow-purple-200 shrink-0">
                            <Wallet size={24} strokeWidth={2.2} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Confirmar Pagamento</h2>
                            <p className="text-xs font-semibold text-slate-400">Contrato: <span className="text-purple-600">{item.codigo}</span></p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all cursor-pointer"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleFormSubmit} className="flex flex-col gap-5">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-bold text-slate-800">Valor da Parcela</label>
                            <input
                                type="text"
                                disabled
                                value={`R$ ${valorParcela.toFixed(2).replace(".", ",")}`}
                                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-600 font-bold text-sm outline-none shadow-xs cursor-not-allowed"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-bold text-slate-800">Multa Por Atraso</label>
                            <input
                                type="number"
                                step="0.01"
                                min="0"
                                value={multaAtraso}
                                onChange={handleMultaChange}
                                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-slate-800 font-bold text-sm outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/10 transition-all shadow-xs"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-bold text-slate-800">Valor Total</label>
                            <input
                                type="text"
                                disabled
                                value={`R$ ${valorTotal.toFixed(2).replace(".", ",")}`}
                                className="w-full px-3 py-2 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 font-bold text-sm outline-none shadow-xs cursor-not-allowed"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-1.5 max-w-xs">
                        <label className="text-xs font-bold text-slate-800">
                            Desconto/Abatimento (R$)
                        </label>
                        <input
                            type="number"
                            min="0"
                            step="0.01"
                            max={valorParcela + multaAtraso}
                            value={desconto}
                            onChange={handleDescontoChange}
                            placeholder="0,00"
                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-slate-800 font-bold text-sm outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/10 transition-all shadow-xs"
                        />
                    </div>

                    <div className="border-t border-slate-100 my-1"></div>

                    <div className="flex items-center justify-end gap-3.5">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2.5 bg-white border border-slate-300 text-slate-700 font-bold text-sm rounded-xl hover:bg-slate-50 transition-all shadow-xs cursor-pointer min-w-28"
                        >
                            Cancelar
                        </button>

                        <button
                            type="submit"
                            disabled={processando}
                            className="px-6 py-2.5 bg-purple-600 text-white font-bold text-sm rounded-xl hover:bg-purple-700 shadow-md shadow-purple-900/20 active:translate-y-px transition-all cursor-pointer flex items-center justify-center gap-2 min-w-36 disabled:opacity-60"
                        >
                            {processando ? (
                                <>
                                    <Loader2 size={18} className="animate-spin" />
                                    Processando...
                                </>
                            ) : (
                                <>
                                    <Check size={18} strokeWidth={2.5} />
                                    Dar Baixa
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default function MovFinanceiro() {
    const [lancamentos, setLancamentos] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [busca, setBusca] = useState("");
    const [statusFiltro, setStatusFiltro] = useState("Todos");
    const [menuAberto, setMenuAberto] = useState(null);

    const [modalBaixaAberto, setModalBaixaAberto] = useState(false);
    const [itemParaBaixa, setItemParaBaixa] = useState(null);

    const hojeStr = new Date().toISOString().split("T")[0];
    const [dataInicio, setDataInicio] = useState("2026-01-01");
    const [dataFim, setDataFim] = useState("2026-12-31");

    const carregarFinanceiro = async () => {
        try {
            setCarregando(true);
            const res = await api.get("/financeiro/");
            setLancamentos(Array.isArray(res.data) ? res.data : []);
        } catch (err) {
            console.error("Erro ao buscar financeiro:", err);
            alert("Falha ao carregar dados financeiros: " + (err.response?.data?.detail || err.message));
        } finally {
            setCarregando(false);
        }
    };

    useEffect(() => {
        carregarFinanceiro();
    }, []);

    const formatarData = (dataIso) => {
        if (!dataIso) return "";
        const [ano, mes, dia] = dataIso.split("-");
        return `${dia}/${mes}/${ano}`;
    };

    const obterDiaSemana = (dataIso) => {
        if (!dataIso) return "";
        const dias = ["Domingo", "Segunda-Feira", "Terça-Feira", "Quarta-Feira", "Quinta-Feira", "Sexta-Feira", "Sábado"];
        const d = new Date(`${dataIso}T00:00:00`);
        return dias[d.getDay()];
    };

    // Cálculos dos cards superiores
    const totalPendente = lancamentos
        .filter((l) => l.status === "Pendente")
        .reduce((acc, l) => acc + (Number(l.valor_parcela) || 0), 0);

    const totalPago = lancamentos
        .filter((l) => l.status === "Pago")
        .reduce((acc, l) => acc + (Number(l.valor_parcela) || 0), 0);

    const totalAtrasado = lancamentos
        .filter((l) => l.status === "Atrasado")
        .reduce((acc, l) => acc + (Number(l.valor_parcela) || 0), 0);

    const totalBruto = lancamentos.reduce((acc, l) => acc + (Number(l.valor_parcela) || 0), 0);

    // Filtragem por busca, status e intervalo de vencimento
    const lancamentosFiltrados = lancamentos.filter((item) => {
        const termo = busca.trim().toLowerCase();
        const bateBusca =
            !termo ||
            item.codigo.toLowerCase().includes(termo) ||
            item.cliente?.toLowerCase().includes(termo) ||
            item.cpf?.includes(termo);

        const bateStatus =
            statusFiltro === "Todos" ||
            (statusFiltro === "Pendentes" && item.status === "Pendente") ||
            (statusFiltro === "Pagos" && item.status === "Pago") ||
            (statusFiltro === "Atrasados" && item.status === "Atrasado");

        const dataVenc = item.vencimento;
        const bateData = (!dataInicio || dataVenc >= dataInicio) && (!dataFim || dataVenc <= dataFim);

        return bateBusca && bateStatus && bateData;
    });

    const toggleMenu = (id) => {
        setMenuAberto(menuAberto === id ? null : id);
    };

    const handleConfirmarBaixa = async (dados) => {
        try {
            console.log("PAYLOAD ENVIADO PARA BAIXA:", dados);

            await api.post("/financeiro/dar-baixa", {
                id_pagamento: Number(dados.id_pagamento) || 0,
                id_locacao: Number(dados.id_locacao),
                valor_pago: Number(dados.valorFinal),
                desconto_aplicado: Number(dados.descontoAplicado) || 0.0,
                multa_cobrada: Number(dados.multaCobrada) || 0.0
            });

            alert("Baixa confirmada com sucesso!");
            setModalBaixaAberto(false);
            carregarFinanceiro();
        } catch (err) {
            console.error("ERRO COMPLETO DA BAIXA:", err.response?.data || err);
            const detalhe = err.response?.data?.detail;
            const msgErro = typeof detalhe === "object" ? JSON.stringify(detalhe, null, 2) : (detalhe || err.message);
            alert("Erro ao confirmar baixa: " + msgErro);
        }
    };

    return (
        <div className="ml-5 p-2 animate-fade-in text-slate-900">
            {/* 1. Cabeçalho */}
            <div id="header" className="flex items-center gap-4 mb-6">
                <Link
                    to="/"
                    className="p-2 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-purple-600 hover:border-purple-200 transition-all shadow-sm md:flex hidden"
                >
                    <ArrowLeft size={20} />
                </Link>
                <div>
                    <h1 className="text-black text-3xl font-bold tracking-tight">Financeiro</h1>
                    <p className="text-gray-500 text-xs font-semibold tracking-wider uppercase mt-1">
                        GERENCIE CONTAS A RECEBER E RECEBIMENTOS
                    </p>
                </div>
            </div>

            {/* 2. Cards Superiores */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center shrink-0">
                        <ShoppingBag size={22} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">A Receber (Pendentes)</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">
                            R$ {totalPendente.toFixed(2).replace(".", ",")}
                        </span>
                        <span className="text-[10px] text-emerald-600 font-bold mt-0.5">
                            {lancamentos.filter((l) => l.status === "Pendente").length} Parcelas Pendentes
                        </span>
                    </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shrink-0">
                        <Check size={22} strokeWidth={3} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">Total Recebido (Pago)</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">
                            R$ {totalPago.toFixed(2).replace(".", ",")}
                        </span>
                        <span className="text-[10px] text-emerald-600 font-bold mt-0.5">
                            {lancamentos.filter((l) => l.status === "Pago").length} Pagos
                        </span>
                    </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-rose-100 text-rose-500 rounded-full flex items-center justify-center shrink-0">
                        <AlertTriangle size={22} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">Inadimplência (Atrasados)</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">
                            R$ {totalAtrasado.toFixed(2).replace(".", ",")}
                        </span>
                        <span className="text-[10px] text-rose-600 font-bold mt-0.5">
                            {lancamentos.filter((l) => l.status === "Atrasado").length} Parcelas Vencidas
                        </span>
                    </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                        <BarChart2 size={22} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">Faturamento Total</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">
                            R$ {totalBruto.toFixed(2).replace(".", ",")}
                        </span>
                        <span className="text-[10px] text-blue-600 font-bold mt-0.5">Base de Contratos</span>
                    </div>
                </div>
            </div>

            {/* 3. Filtros */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm mb-6 flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex-1 min-w-[240px]">
                        <div className="relative">
                            <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                            <input
                                type="text"
                                value={busca}
                                onChange={(e) => setBusca(e.target.value)}
                                placeholder="Buscar por contrato (ex: LOC-000001), cliente ou CPF..."
                                className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl outline-none focus:border-purple-600 text-sm transition-all shadow-sm"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-2 bg-white px-3 py-2 border border-slate-200 rounded-xl shadow-sm hover:border-purple-300 transition-all cursor-pointer">
                        <Calendar size={16} className="text-slate-400 shrink-0" />
                        <div className="flex items-center gap-1 text-xs font-semibold text-slate-700">
                            <input
                                type="date"
                                value={dataInicio}
                                onChange={(e) => setDataInicio(e.target.value)}
                                className="bg-transparent outline-none cursor-pointer w-[92px] focus:text-purple-600"
                            />
                            <span className="text-slate-400 font-bold">-</span>
                            <input
                                type="date"
                                value={dataFim}
                                onChange={(e) => setDataFim(e.target.value)}
                                className="bg-transparent outline-none cursor-pointer w-[92px] focus:text-purple-600"
                            />
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => alert("Exportação em desenvolvimento")}
                        className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm cursor-pointer"
                    >
                        <Download size={16} className="text-slate-500" />
                        Exportar
                    </button>
                </div>

                <div className="flex items-center gap-2 flex-wrap border-t border-slate-100 pt-3">
                    {["Todos", "Pendentes", "Pagos", "Atrasados"].map((status) => (
                        <button
                            key={status}
                            type="button"
                            onClick={() => setStatusFiltro(status)}
                            className={`px-5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${statusFiltro === status
                                ? "bg-purple-600 text-white border-purple-600 shadow-sm"
                                : "bg-slate-100 text-slate-600 border-transparent hover:bg-slate-200"
                                }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </div>

            {/* 4. Tabela de Lançamentos */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-visible relative mb-6">
                <div className="overflow-x-auto min-h-[320px]">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-slate-100 text-slate-800 text-xs font-bold bg-slate-50/50">
                                <th className="p-4 pl-6">Contrato</th>
                                <th className="p-4">Cliente</th>
                                <th className="p-4">Vencimento</th>
                                <th className="p-4">Valor da Parcela</th>
                                <th className="p-4">Forma de Pagamento</th>
                                <th className="p-4">Status</th>
                                <th className="p-4 pr-6 text-center">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm">
                            {carregando ? (
                                <tr>
                                    <td colSpan={7} className="p-12 text-center text-slate-400">
                                        <div className="flex items-center justify-center gap-2">
                                            <Loader2 size={18} className="animate-spin text-purple-600" />
                                            <span>Carregando financeiro...</span>
                                        </div>
                                    </td>
                                </tr>
                            ) : lancamentosFiltrados.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="p-12 text-center text-slate-400">
                                        Nenhum lançamento encontrado.
                                    </td>
                                </tr>
                            ) : (
                                lancamentosFiltrados.map((item) => (
                                    <tr key={item.id_pagamento} className="hover:bg-slate-50/60 transition-all h-16">
                                        <td className="p-4 pl-6 font-bold text-purple-600 cursor-pointer hover:underline">
                                            {item.codigo}
                                        </td>

                                        <td className="p-4">
                                            <div className="flex flex-col">
                                                <span className="font-bold text-slate-800 text-xs">{item.cliente}</span>
                                                <span className="text-[11px] text-slate-400 font-medium">{item.cpf}</span>
                                            </div>
                                        </td>

                                        <td className="p-4">
                                            <div className="flex flex-col">
                                                <span className="font-bold text-slate-800 text-xs">{formatarData(item.vencimento)}</span>
                                                <span className="text-[11px] text-slate-400 font-medium">{obterDiaSemana(item.vencimento)}</span>
                                            </div>
                                        </td>

                                        <td className="p-4 font-bold text-slate-800 text-xs">
                                            R$ {Number(item.valor_parcela).toFixed(2).replace(".", ",")}
                                        </td>

                                        <td className="p-4">
                                            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                                                {item.forma_pagamento === "Pix" && (
                                                    <>
                                                        <QrCode size={16} className="text-emerald-500" />
                                                        <span>Pix</span>
                                                    </>
                                                )}
                                                {item.forma_pagamento.toLowerCase().includes("cartão") && (
                                                    <>
                                                        <CreditCard size={16} className="text-slate-500" />
                                                        <span>{item.forma_pagamento}</span>
                                                    </>
                                                )}
                                                {item.forma_pagamento.toLowerCase().includes("dinheiro") && (
                                                    <>
                                                        <DollarSign size={16} className="text-emerald-600" />
                                                        <span>Dinheiro</span>
                                                    </>
                                                )}
                                                {!["pix", "cartão", "dinheiro"].some((term) => item.forma_pagamento.toLowerCase().includes(term)) && (
                                                    <span>{item.forma_pagamento}</span>
                                                )}
                                            </div>
                                        </td>

                                        <td className="p-4">
                                            <div className="flex items-center gap-2">
                                                {item.status === "Pago" && (
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px]">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                                                        Pago
                                                    </span>
                                                )}

                                                {item.status === "Pendente" && (
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-bold text-[11px]">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
                                                        Pendente
                                                    </span>
                                                )}

                                                {item.status === "Atrasado" && (
                                                    <>
                                                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 font-bold text-[11px]">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-rose-600"></span>
                                                            Atrasado
                                                        </span>
                                                        {item.badge_extra && (
                                                            <span className="px-2 py-0.5 rounded bg-rose-200 text-rose-800 font-bold text-[10px]">
                                                                {item.badge_extra}
                                                            </span>
                                                        )}
                                                    </>
                                                )}
                                            </div>
                                        </td>

                                        <td className="p-4 pr-6 text-center relative">
                                            <button
                                                type="button"
                                                onClick={() => toggleMenu(item.id_pagamento)}
                                                className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-lg transition-all cursor-pointer"
                                            >
                                                <MoreVertical size={18} />
                                            </button>

                                            {menuAberto === item.id_pagamento && (
                                                <div className="absolute right-6 top-12 w-48 bg-white rounded-xl shadow-xl border border-slate-100 p-1.5 z-50 flex flex-col gap-1 text-left animate-in fade-in zoom-in-95 duration-100">
                                                    {item.status !== "Pago" && (
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                setItemParaBaixa(item);
                                                                setModalBaixaAberto(true);
                                                                setMenuAberto(null);
                                                            }}
                                                            className="flex items-center gap-2 w-full px-2.5 py-1.5 text-xs text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg font-semibold transition-all cursor-pointer"
                                                        >
                                                            <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                                                            <div className="flex flex-col">
                                                                <span>Dar Baixa</span>
                                                                <span className="text-[9px] text-slate-400 font-normal">(Confirmar Pagamento)</span>
                                                            </div>
                                                        </button>
                                                    )}

                                                    <button
                                                        type="button"
                                                        onClick={() => alert(`Recibo do contrato ${item.codigo}`)}
                                                        className="flex items-center gap-2 w-full px-2.5 py-1.5 text-xs text-slate-700 hover:bg-purple-50 hover:text-purple-700 rounded-lg font-semibold transition-all cursor-pointer"
                                                    >
                                                        <FileText size={14} className="text-purple-600 shrink-0" />
                                                        <span>Gerar Recibo (PDF)</span>
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => alert(`Estorno do contrato ${item.codigo}`)}
                                                        className="flex items-center gap-2 w-full px-2.5 py-1.5 text-xs text-rose-600 hover:bg-rose-50 rounded-lg font-semibold transition-all cursor-pointer"
                                                    >
                                                        <RotateCcw size={14} className="shrink-0" />
                                                        <span>Estornar Pagamento</span>
                                                    </button>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* 5. Paginação */}
                <div className="p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                    <span>
                        Mostrando 1 a {lancamentosFiltrados.length} de {lancamentosFiltrados.length} Lançamentos
                    </span>

                    <div className="flex items-center gap-1">
                        <button type="button" className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-400 disabled:opacity-50">
                            <ChevronLeft size={16} />
                        </button>
                        <button type="button" className="w-8 h-8 rounded-lg bg-purple-600 text-white font-bold text-xs flex items-center justify-center shadow-sm">
                            1
                        </button>
                        <button type="button" className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600">
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            </div>

            <ModalDarBaixa
                isOpen={modalBaixaAberto}
                item={itemParaBaixa}
                onClose={() => setModalBaixaAberto(false)}
                onConfirmar={handleConfirmarBaixa}
            />
        </div>
    );
}