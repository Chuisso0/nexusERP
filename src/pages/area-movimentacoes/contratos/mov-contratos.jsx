import { useState } from "react";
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
    ArrowLeft
} from "lucide-react";

export default function Contratos() {
    // Estado para controle do filtro de status selecionado
    const [statusFiltro, setStatusFiltro] = useState("Todos");
    // Estado para controlar qual menu de ações de linha está aberto
    const [menuAberto, setMenuAberto] = useState(null);

    // ESTADOS DE DATA PARA OS INPUTS NATIVOS (Formato AAAA-MM-DD para o HTML)
    const [dataInicio, setDataInicio] = useState("2026-05-01");
    const [dataFim, setDataFim] = useState("2026-05-31");

    // Dados simulados
    const locacoes = [
        {
            id: "LOC-2026-0000001",
            cliente: "Joao da Silva Santos",
            cpf: "000.548.684-55",
            equipamento: "2 Itens",
            detalheEquipamento: "Betoneira, Martelete",
            vencimento: "25/06/2026",
            diaSemana: "Quarta-Feira",
            valorTotal: "630,00",
            status: "Ativo",
            badgeExtra: null
        },
        {
            id: "LOC-2026-0000002",
            cliente: "Joao da Silva Santos",
            cpf: "000.548.684-55",
            equipamento: "2 Itens",
            detalheEquipamento: "Betoneira, Martelete",
            vencimento: "25/06/2026",
            diaSemana: "Quarta-Feira",
            valorTotal: "630,00",
            status: "Vencido",
            badgeExtra: "3 dias"
        }
    ];

    const toggleMenu = (id) => {
        if (menuAberto === id) {
            setMenuAberto(null);
        } else {
            setMenuAberto(id);
        }
    };

    return (
        <div className="ml-5 p-2 animate-fade-in text-slate-900">

            {/* 1. CABEÇALHO DA PÁGINA (PADRÃO IDÊNTICO AO CADASTRO DE CLIENTE) */}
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

            {/* 2. CARD DE FILTROS SUPERIOR */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm mb-6 flex flex-wrap items-center justify-between gap-4">

                {/* Campo Buscar */}
                <div className="flex flex-col gap-1.5 flex-1 min-w-[220px]">
                    <label className="text-black text-xs font-bold">Buscar:</label>
                    <div className="relative">
                        <input
                            type="text"
                            placeholder=""
                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl outline-none focus:border-purple-600 text-sm transition-all shadow-sm"
                        />
                    </div>
                </div>

                {/* Filtro por Pílulas de Status */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-black text-xs font-bold">Status:</label>
                    <div className="flex items-center gap-2 flex-wrap">

                        <button
                            type="button"
                            onClick={() => setStatusFiltro("Todos")}
                            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${statusFiltro === "Todos"
                                ? "bg-purple-600 text-white shadow-sm"
                                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                }`}
                        >
                            Todos
                        </button>

                        <button
                            type="button"
                            onClick={() => setStatusFiltro("Ativos")}
                            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${statusFiltro === "Ativos"
                                ? "bg-emerald-600 text-white border-emerald-600"
                                : "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                                }`}
                        >
                            Ativos
                        </button>

                        <button
                            type="button"
                            onClick={() => setStatusFiltro("Vencidos")}
                            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${statusFiltro === "Vencidos"
                                ? "bg-rose-600 text-white border-rose-600"
                                : "bg-rose-50 text-rose-600 border-rose-200 hover:bg-rose-100"
                                }`}
                        >
                            Vencidos
                        </button>

                        <button
                            type="button"
                            onClick={() => setStatusFiltro("Finalizados")}
                            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${statusFiltro === "Finalizados"
                                ? "bg-slate-700 text-white border-slate-700"
                                : "bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100"
                                }`}
                        >
                            Finalizados
                        </button>

                        <button
                            type="button"
                            onClick={() => setStatusFiltro("Cancelados")}
                            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${statusFiltro === "Cancelados"
                                ? "bg-rose-700 text-white border-rose-700"
                                : "bg-rose-50 text-rose-500 border-rose-200 hover:bg-rose-100"
                                }`}
                        >
                            Cancelados
                        </button>

                    </div>
                </div>

                {/* 3. CAMPO PERÍODO DE CRIAÇÃO (INPUTS NATIVOS HTML5) */}
                <div className="flex flex-col gap-1.5 min-w-[260px]">
                    <label className="text-black text-xs font-bold">Período de Criação</label>
                    <div className="flex items-center gap-2 bg-white px-3 py-2 border border-slate-200 rounded-xl shadow-sm hover:border-purple-300 transition-all">
                        <Calendar size={16} className="text-slate-400 shrink-0" />

                        <div className="flex items-center gap-1 w-full text-xs font-semibold text-slate-700">
                            {/* Input Data Inicial */}
                            <input
                                type="date"
                                value={dataInicio}
                                onChange={(e) => setDataInicio(e.target.value)}
                                onClick={(e) => e.target.showPicker && e.target.showPicker()}
                                className="bg-transparent outline-none cursor-pointer w-[92px] focus:text-purple-600 [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:w-0"
                            />

                            <span className="text-slate-400 font-bold">-</span>

                            {/* Input Data Final */}
                            <input
                                type="date"
                                value={dataFim}
                                onChange={(e) => setDataFim(e.target.value)}
                                onClick={(e) => e.target.showPicker && e.target.showPicker()}
                                className="bg-transparent outline-none cursor-pointer w-[92px] focus:text-purple-600 [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:w-0"
                            />
                        </div>
                    </div>
                </div>

            </div>

            {/* 3. CARDS DE RESUMO / MÉTRICAS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

                {/* Locações Ativas */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center shrink-0">
                        <FileText size={22} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">Locações Ativas</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">28</span>
                        <span className="text-[10px] text-emerald-600 font-bold mt-0.5">Em Aberto</span>
                    </div>
                </div>

                {/* Vencidas Hoje */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-rose-100 text-rose-500 rounded-full flex items-center justify-center shrink-0">
                        <AlertTriangle size={22} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">Vencidas Hoje</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">5</span>
                        <span className="text-[10px] text-rose-600 font-bold mt-0.5">Requer Atenção</span>
                    </div>
                </div>

                {/* Em Atraso */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center shrink-0">
                        <Clock size={22} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">Em Atraso</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">12</span>
                        <span className="text-[10px] text-amber-600 font-bold mt-0.5">Atrasado</span>
                    </div>
                </div>

                {/* Receitas do Mês */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shrink-0">
                        <DollarSign size={22} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">Receitas do Mês</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">R$ 18.630,00</span>
                        <span className="text-[10px] text-slate-400 font-medium mt-0.5">Total Faturado</span>
                    </div>
                </div>

            </div>

            {/* 4. TABELA DE CONTRATOS */}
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
                            {locacoes.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50/60 transition-all">

                                    <td className="p-4 pl-6 font-bold text-purple-600 cursor-pointer hover:underline">
                                        {item.id}
                                    </td>

                                    <td className="p-4">
                                        <div className="flex flex-col">
                                            <span className="font-bold text-slate-800 text-xs">{item.cliente}</span>
                                            <span className="text-[11px] text-slate-400 font-medium">{item.cpf}</span>
                                        </div>
                                    </td>

                                    <td className="p-4">
                                        <div className="flex flex-col">
                                            <span className="font-bold text-slate-800 text-xs">{item.equipamento}</span>
                                            <span className="text-[11px] text-slate-400 font-medium">{item.detalheEquipamento}</span>
                                        </div>
                                    </td>

                                    <td className="p-4">
                                        <div className="flex flex-col">
                                            <span className="font-bold text-slate-800 text-xs">{item.vencimento}</span>
                                            <span className="text-[11px] text-slate-400 font-medium">{item.diaSemana}</span>
                                        </div>
                                    </td>

                                    <td className="p-4 font-bold text-slate-800 text-xs">
                                        {item.valorTotal}
                                    </td>

                                    <td className="p-4">
                                        <div className="flex items-center gap-2">
                                            {item.status === "Ativo" && (
                                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px]">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                                                    Ativo
                                                </span>
                                            )}

                                            {item.status === "Vencido" && (
                                                <>
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 font-bold text-[11px]">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-rose-600"></span>
                                                        Vencido
                                                    </span>
                                                    {item.badgeExtra && (
                                                        <span className="px-2 py-0.5 rounded bg-rose-200 text-rose-800 font-bold text-[10px]">
                                                            {item.badgeExtra}
                                                        </span>
                                                    )}
                                                </>
                                            )}
                                        </div>
                                    </td>

                                    <td className="p-4 pr-6 text-center relative">
                                        <button
                                            type="button"
                                            onClick={() => toggleMenu(item.id)}
                                            className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-lg transition-all cursor-pointer"
                                        >
                                            <MoreVertical size={18} />
                                        </button>

                                        {menuAberto === item.id && (
                                            <div className="absolute right-6 top-12 w-44 bg-white rounded-xl shadow-xl border border-slate-100 p-1.5 z-50 flex flex-col gap-1 text-left animate-in fade-in zoom-in-95 duration-100">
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
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* 5. RODAPÉ DE PAGINAÇÃO */}
                <div className="p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                    <span>Mostrando 1 a x de x Locações</span>

                    <div className="flex items-center gap-1">
                        <button type="button" className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-400 disabled:opacity-50">
                            <ChevronLeft size={16} />
                        </button>
                        <button type="button" className="w-8 h-8 rounded-lg bg-purple-600 text-white font-bold text-xs flex items-center justify-center shadow-sm">
                            1
                        </button>
                        <button type="button" className="w-8 h-8 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center justify-center">
                            2
                        </button>
                        <button type="button" className="w-8 h-8 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center justify-center">
                            3
                        </button>
                        <span className="px-1 text-slate-400">...</span>
                        <button type="button" className="w-8 h-8 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center justify-center">
                            4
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