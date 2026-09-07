import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
    FileText,
    AlertTriangle,
    Clock,
    DollarSign,
    Calendar,
    MoreVertical,
    Eye,
    RefreshCw,
    Undo2,
    XCircle,
    ChevronLeft,
    ChevronRight,
    ArrowLeft,
    Loader2
} from "lucide-react";
import api from "../../../services/api";

export default function Contratos() {
    const [locacoes, setLocacoes] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [busca, setBusca] = useState("");
    const [statusFiltro, setStatusFiltro] = useState("Todos");
    const [menuAberto, setMenuAberto] = useState(null);

    const hojeStr = new Date().toISOString().split("T")[0];
    const [dataInicio, setDataInicio] = useState("2026-01-01");
    const [dataFim, setDataFim] = useState(hojeStr);

    const carregarContratos = async () => {
        try {
            setCarregando(true);
            const res = await api.get("/locacoes/");
            setLocacoes(Array.isArray(res.data) ? res.data : []);
        } catch (err) {
            console.error("Erro ao listar locações:", err.response?.data || err.message);
            alert(`Falha ao buscar contratos: ${err.response?.data?.detail || err.message}`);
        } finally {
            setCarregando(false);
        }
    };

    useEffect(() => {
        carregarContratos();
    }, []);

    const toggleMenu = (id) => {
        setMenuAberto(menuAberto === id ? null : id);
    };

    // Formatação de datas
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

    const hoje = new Date().toISOString().split("T")[0];

    // Helper para identificar o status visual consistente de cada locação
    const getStatusReal = (item) => {
        const s = String(item.status || "").toLowerCase();
        if (s.includes("finaliza")) return "Finalizados";
        if (s.includes("cancela")) return "Cancelados";

        const ehAtivo = s.includes("ativ") || s === "aberto";
        if (ehAtivo && item.data_vencimento && item.data_vencimento < hoje) {
            return "Vencidos";
        }
        return "Ativos";
    };

    // Métricas dos Cards
    const ativas = locacoes.filter((l) => getStatusReal(l) === "Ativos").length;
    const vencidasHoje = locacoes.filter((l) => l.data_vencimento === hoje && getStatusReal(l) === "Ativos").length;
    const emAtraso = locacoes.filter((l) => getStatusReal(l) === "Vencidos").length;
    const totalReceitas = locacoes.reduce((acc, l) => acc + (Number(l.valor_total) || 0), 0);

    // Filtros com suporte a "LOC-000001", apenas números, CPF e Nome
    const locacoesFiltradas = locacoes.filter((item) => {
        const termo = busca.trim().toLowerCase();
        const codigoFormatado = `loc-${String(item.id_locacao).padStart(6, "0")}`.toLowerCase();
        const idNumerico = String(item.id_locacao);

        const bateBusca =
            !termo ||
            item.cliente_nome?.toLowerCase().includes(termo) ||
            item.cliente_cpf?.toLowerCase().includes(termo) ||
            codigoFormatado.includes(termo) ||
            idNumerico.includes(termo);

        const statusItem = getStatusReal(item);
        const bateStatus = statusFiltro === "Todos" || statusFiltro === statusItem;

        const dataCriacao = item.data_locacao;
        const bateData = (!dataInicio || dataCriacao >= dataInicio) && (!dataFim || dataCriacao <= dataFim);

        return bateBusca && bateStatus && bateData;
    });

    return (
        <div className="ml-5 p-2 animate-fade-in text-slate-900">
            {/* 1. Cabeçalho */}
            <div id="header" className="flex items-center gap-4 mb-8">
                <Link
                    to="/"
                    className="p-2 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-purple-600 hover:border-purple-200 transition-all shadow-sm md:flex hidden"
                >
                    <ArrowLeft size={20} />
                </Link>
                <div>
                    <h1 className="text-black text-3xl font-bold tracking-tight">Contratos</h1>
                    <p className="text-gray-500 text-xs font-semibold tracking-wider uppercase mt-1">
                        Gerencie todos os contratos do sistema
                    </p>
                </div>
            </div>

            {/* 2. Filtros */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm mb-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-col gap-1.5 flex-1 min-w-[220px]">
                    <label className="text-black text-xs font-bold">Buscar:</label>
                    <input
                        type="text"
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                        placeholder="Buscar por cliente, CPF ou ID (ex: LOC-000001)..."
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl outline-none focus:border-purple-600 text-sm transition-all shadow-sm"
                    />
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className="text-black text-xs font-bold">Status:</label>
                    <div className="flex items-center gap-2 flex-wrap">
                        {["Todos", "Ativos", "Vencidos", "Finalizados", "Cancelados"].map((status) => (
                            <button
                                key={status}
                                type="button"
                                onClick={() => setStatusFiltro(status)}
                                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${statusFiltro === status
                                    ? "bg-purple-600 text-white shadow-sm"
                                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                    }`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-1.5 min-w-[260px]">
                    <label className="text-black text-xs font-bold">Período de Criação</label>
                    <div className="flex items-center gap-2 bg-white px-3 py-2 border border-slate-200 rounded-xl shadow-sm hover:border-purple-300 transition-all">
                        <Calendar size={16} className="text-slate-400 shrink-0" />
                        <div className="flex items-center gap-1 w-full text-xs font-semibold text-slate-700">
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
                </div>
            </div>

            {/* 3. Cards de Métricas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center shrink-0">
                        <FileText size={22} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">Locações Ativas</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">{ativas}</span>
                        <span className="text-[10px] text-emerald-600 font-bold mt-0.5">Em Aberto</span>
                    </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-rose-100 text-rose-500 rounded-full flex items-center justify-center shrink-0">
                        <AlertTriangle size={22} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">Vencidas Hoje</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">{vencidasHoje}</span>
                        <span className="text-[10px] text-rose-600 font-bold mt-0.5">Requer Atenção</span>
                    </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center shrink-0">
                        <Clock size={22} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">Em Atraso</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">{emAtraso}</span>
                        <span className="text-[10px] text-amber-600 font-bold mt-0.5">Atrasado</span>
                    </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shrink-0">
                        <DollarSign size={22} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">Receitas do Mês</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">
                            R$ {totalReceitas.toFixed(2).replace(".", ",")}
                        </span>
                        <span className="text-[10px] text-slate-400 font-medium mt-0.5">Total Faturado</span>
                    </div>
                </div>
            </div>

            {/* 4. Tabela de Contratos */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-visible relative mb-6">
                <div className="overflow-x-auto min-h-[300px]">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-slate-100 text-slate-800 text-xs font-bold">
                                <th className="p-4 pl-6">ID da Locação</th>
                                <th className="p-4">Cliente</th>
                                <th className="p-4">Equipamento</th>
                                <th className="p-4">Vencimento</th>
                                <th className="p-4">Valor Total</th>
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
                                            <span>Carregando contratos...</span>
                                        </div>
                                    </td>
                                </tr>
                            ) : locacoesFiltradas.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="p-12 text-center text-slate-400">
                                        Nenhum contrato encontrado.
                                    </td>
                                </tr>
                            ) : (
                                locacoesFiltradas.map((item) => {
                                    const statusReal = getStatusReal(item);
                                    return (
                                        <tr key={item.id_locacao} className="hover:bg-slate-50/60 transition-all">
                                            <td className="p-4 pl-6 font-bold text-purple-600 cursor-pointer hover:underline">
                                                LOC-{String(item.id_locacao).padStart(6, "0")}
                                            </td>

                                            <td className="p-4">
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-slate-800 text-xs">{item.cliente_nome}</span>
                                                    <span className="text-[11px] text-slate-400 font-medium">{item.cliente_cpf}</span>
                                                </div>
                                            </td>

                                            <td className="p-4">
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-slate-800 text-xs">
                                                        {item.total_itens} {item.total_itens === 1 ? "Item" : "Itens"}
                                                    </span>
                                                    <span className="text-[11px] text-slate-400 font-medium truncate max-w-[200px]">
                                                        {item.detalhe_equipamentos || "Sem descrição"}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="p-4">
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-slate-800 text-xs">{formatarData(item.data_vencimento)}</span>
                                                    <span className="text-[11px] text-slate-400 font-medium">{obterDiaSemana(item.data_vencimento)}</span>
                                                </div>
                                            </td>

                                            <td className="p-4 font-bold text-slate-800 text-xs">
                                                R$ {Number(item.valor_total).toFixed(2).replace(".", ",")}
                                            </td>

                                            <td className="p-4">
                                                {statusReal === "Vencidos" && (
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 font-bold text-[11px]">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-rose-600"></span>
                                                        Vencido
                                                    </span>
                                                )}
                                                {statusReal === "Ativos" && (
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px]">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                                                        {item.status}
                                                    </span>
                                                )}
                                                {statusReal === "Finalizados" && (
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-600 font-bold text-[11px]">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                                                        {item.status}
                                                    </span>
                                                )}
                                                {statusReal === "Cancelados" && (
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-500 font-bold text-[11px]">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
                                                        Cancelado
                                                    </span>
                                                )}
                                            </td>

                                            <td className="p-4 pr-6 text-center relative">
                                                <button
                                                    type="button"
                                                    onClick={() => toggleMenu(item.id_locacao)}
                                                    className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-lg transition-all cursor-pointer"
                                                >
                                                    <MoreVertical size={18} />
                                                </button>

                                                {menuAberto === item.id_locacao && (
                                                    <div className="absolute right-6 top-12 w-44 bg-white rounded-xl shadow-xl border border-slate-100 p-1.5 z-50 flex flex-col gap-1 text-left">
                                                        <button type="button" className="flex items-center gap-2 w-full px-2.5 py-1.5 text-xs text-slate-600 hover:bg-slate-50 rounded-lg font-medium transition-all">
                                                            <Eye size={14} className="text-slate-400" />
                                                            Ver Detalhes
                                                        </button>
                                                        <button type="button" className="flex items-center gap-2 w-full px-2.5 py-1.5 text-xs text-slate-600 hover:bg-slate-50 rounded-lg font-medium transition-all">
                                                            <RefreshCw size={14} className="text-slate-400" />
                                                            Renovar Contrato
                                                        </button>
                                                        <Link to="/devolucao" className="flex items-center gap-2 w-full px-2.5 py-1.5 text-xs text-purple-600 hover:bg-purple-50 rounded-lg font-medium transition-all">
                                                            <Undo2 size={14} />
                                                            Ir Para Devolução
                                                        </Link>
                                                        <button type="button" className="flex items-center gap-2 w-full px-2.5 py-1.5 text-xs text-rose-600 hover:bg-rose-50 rounded-lg font-medium transition-all">
                                                            <XCircle size={14} />
                                                            Cancelar Locação
                                                        </button>
                                                    </div>
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>

                {/* 5. Paginação */}
                <div className="p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                    <span>Mostrando {locacoesFiltradas.length} de {locacoes.length} Locações</span>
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
        </div>
    );
}