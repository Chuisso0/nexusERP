import { useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowLeft,
    Calendar,
    Download,
    PieChart as PieIcon,
    Package,
    Wrench,
    DollarSign,
    ChevronLeft,
    ChevronRight
} from "lucide-react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from "recharts";

// IMPORTAÇÃO DO COMPONENTE COUNTUP ISOLADO
import CountUp from "../../../components/contup/contup"; // Ajuste o caminho de acordo com a sua estrutura de pastas

export default function RelProdutos() {
    // ESTADOS DE DATA PARA O SELETOR HTML5
    const [dataInicio, setDataInicio] = useState("2026-05-01");
    const [dataFim, setDataFim] = useState("2026-05-31");

    // DADOS MOCKADOS - TOP 5 PRODUTOS MAIS ALUGADOS (BARRAS HORIZONTAIS)
    const dadosTopProdutos = [
        { equipamento: "Andaimes", locacoes: 120 },
        { equipamento: "Betoneira 400L 220v", locacoes: 95 },
        { equipamento: "Martelete 30kg", locacoes: 88 },
        { equipamento: "Furadeira de Impacto", locacoes: 62 },
        { equipamento: "Compactador de Solo", locacoes: 45 }
    ];

    // DADOS MOCKADOS - GIRO DE ESTOQUE VS SAZONALIDADE (LINHA / ÁREA)
    const dadosSazonalidade = [
        { mes: "Jan/2026", giro: 65 },
        { mes: "Fev/2026", giro: 72 },
        { mes: "Mar/2026", giro: 78 },
        { mes: "Abr/2026", giro: 82 },
        { mes: "Mai/2026", giro: 85 },
        { mes: "Jun/2026", giro: 80 },
        { mes: "Jul/2026", giro: 75 },
        { mes: "Ago/2026", giro: 68 },
        { mes: "Set/2026", giro: 60 },
        { mes: "Out/2026", giro: 58 },
        { mes: "Nov/2026", giro: 55 },
        { mes: "Dez/2026", giro: 60 }
    ];

    // DADOS MOCKADOS - TABELA DE VIABILIDADE POR EQUIPAMENTO
    const analiseViabilidade = [
        {
            equipamento: "Betoneira 400L 220v",
            qtdTotal: 15,
            diasAlugado: "24 dias",
            receitaGerada: "R$12.450,00",
            indiceQuebra: "2,1%",
            status: "Excelente",
            statusCor: "text-emerald-600 font-bold",
            quebraCor: "text-emerald-600 font-bold"
        },
        {
            equipamento: "Martelete 30kg",
            qtdTotal: 10,
            diasAlugado: "18 dias",
            receitaGerada: "R$8.200,00",
            indiceQuebra: "12,5%",
            status: "Atenção",
            statusCor: "text-amber-600 font-bold",
            quebraCor: "text-rose-600 font-bold"
        },
        {
            equipamento: "Andaimes",
            qtdTotal: 30,
            diasAlugado: "27 dias",
            receitaGerada: "R$15.600,00",
            indiceQuebra: "1,8%",
            status: "Excelente",
            statusCor: "text-emerald-600 font-bold",
            quebraCor: "text-emerald-600 font-bold"
        },
        {
            equipamento: "Furadeira",
            qtdTotal: 12,
            diasAlugado: "15 dias",
            receitaGerada: "R$4.300,00",
            indiceQuebra: "3,2%",
            status: "Bom",
            statusCor: "text-blue-600 font-bold",
            quebraCor: "text-emerald-600 font-bold"
        },
        {
            equipamento: "Compactador",
            qtdTotal: 8,
            diasAlugado: "20 dias",
            receitaGerada: "R$6.800,00",
            indiceQuebra: "6,7%",
            status: "Regular",
            statusCor: "text-amber-500 font-bold",
            quebraCor: "text-amber-600 font-bold"
        }
    ];

    return (
        <div className="ml-5 p-2 animate-fade-in text-slate-900">

            {/* 1. CABEÇALHO DA PÁGINA */}
            <div id="header" className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                    <Link
                        to="/"
                        className="p-2 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-purple-600 hover:border-purple-200 transition-all shadow-sm md:flex hidden"
                    >
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <h1 className="text-black text-3xl font-bold tracking-tight">Relatórios de Produtos</h1>
                        <p className="text-gray-500 text-xs font-semibold tracking-wider uppercase mt-1">
                            ANÁLISES DE GIRO DE ESTOQUE, UTILIZAÇÃO E INVENTÁRIO
                        </p>
                    </div>
                </div>

                {/* Filtro de Data + Botão Exportar */}
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 bg-white px-3 py-2 border border-slate-200 rounded-xl shadow-sm hover:border-purple-300 transition-all cursor-pointer">
                        <Calendar size={16} className="text-slate-400 shrink-0" />
                        <div className="flex items-center gap-1 text-xs font-semibold text-slate-700">
                            <input
                                type="date"
                                value={dataInicio}
                                onChange={(e) => setDataInicio(e.target.value)}
                                onClick={(e) => e.target.showPicker && e.target.showPicker()}
                                className="bg-transparent outline-none cursor-pointer w-[92px] focus:text-purple-600 [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:w-0"
                            />
                            <span className="text-slate-400 font-bold">-</span>
                            <input
                                type="date"
                                value={dataFim}
                                onChange={(e) => setDataFim(e.target.value)}
                                onClick={(e) => e.target.showPicker && e.target.showPicker()}
                                className="bg-transparent outline-none cursor-pointer w-[92px] focus:text-purple-600 [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:w-0"
                            />
                        </div>
                    </div>

                    <button
                        type="button"
                        className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm cursor-pointer"
                    >
                        <Download size={16} className="text-slate-500" />
                        Exportar
                    </button>
                </div>
            </div>

            {/* 2. CARDS SUPERIORES DE KPIS COM ANIMAÇÃO DE COUNT UP */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

                {/* Card 1: Taxa de Ocupação Média */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center shrink-0">
                        <PieIcon size={22} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">Taxa de Ocupação Média</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">
                            <CountUp target={78} suffix="%" />
                        </span>
                        <span className="text-[10px] text-purple-600 font-bold mt-0.5">Média de Ocupação</span>
                    </div>
                </div>

                {/* Card 2: Total de Itens em Estoque */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shrink-0">
                        <Package size={22} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">Total de Itens em Estoque</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">
                            <CountUp target={142} suffix=" Unidades" />
                        </span>
                        <span className="text-[10px] text-slate-400 font-semibold mt-0.5">Total de Equipamentos Ativos</span>
                    </div>
                </div>

                {/* Card 3: Equipamentos em Manutenção */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center shrink-0">
                        <Wrench size={22} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">Equipamentos em Manutenção</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">
                            <CountUp target={8} />
                        </span>
                        <span className="text-[10px] text-amber-600 font-bold mt-0.5">Indisponíveis para Locação</span>
                    </div>
                </div>

                {/* Card 4: Custo Estimado de Avarias */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-rose-100 text-rose-500 rounded-full flex items-center justify-center shrink-0">
                        <DollarSign size={22} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">Custo Estimado de Avarias</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">
                            <CountUp target={4200} prefix="R$ " isCurrency={true} />
                        </span>
                        <span className="text-[10px] text-rose-600 font-bold mt-0.5">Gastos com Manutenção</span>
                    </div>
                </div>

            </div>

            {/* 3. SEÇÃO DOS DOIS GRÁFICOS (SIDE BY SIDE) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">

                {/* GRÁFICO 1: BARRAS HORIZONTAIS - Top 5 Produtos Mais Alugados */}
                <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between min-h-[360px]">
                    <h2 className="text-base font-bold text-slate-900 mb-4">
                        Produtos Mais Alugados (Top 5 por Volume)
                    </h2>

                    <div className="w-full h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                layout="vertical"
                                data={dadosTopProdutos}
                                margin={{ top: 0, right: 30, left: 30, bottom: 0 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                                <XAxis type="number" tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} />
                                <YAxis dataKey="equipamento" type="category" tick={{ fontSize: 11, fill: "#334155" }} axisLine={false} tickLine={false} width={130} />
                                <Tooltip
                                    formatter={(value) => [`${value} locações`, "Volume"]}
                                    contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0", fontSize: "12px" }}
                                />
                                <Bar dataKey="locacoes" fill="#9333ea" radius={[0, 6, 6, 0]} barSize={16} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* GRÁFICO 2: ÁREA - Giro de Estoque vs Sazonalidade Mês a Mês */}
                <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between min-h-[360px]">
                    <h2 className="text-base font-bold text-slate-900 mb-4">
                        Giro de Estoque vs. Sazonalidade (Mês a Mês)
                    </h2>

                    <div className="w-full h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={dadosSazonalidade} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="corGiro" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#9333ea" stopOpacity={0.25} />
                                        <stop offset="95%" stopColor="#9333ea" stopOpacity={0.0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="mes" tick={{ fontSize: 9, fill: "#64748b" }} axisLine={false} tickLine={false} />
                                <YAxis tickFormatter={(v) => `${v}%`} domain={[0, 100]} tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} />
                                <Tooltip
                                    formatter={(value) => [`${value}%`, "Taxa de Giro"]}
                                    contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0", fontSize: "12px" }}
                                />
                                <Area type="monotone" dataKey="giro" stroke="#9333ea" strokeWidth={2.5} fillOpacity={1} fill="url(#corGiro)" dot={{ r: 3, fill: "#9333ea" }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

            </div>

            {/* 4. TABELA DE ANÁLISE DE VIABILIDADE POR EQUIPAMENTO */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden mb-6">
                <div className="p-5 border-b border-slate-100">
                    <h2 className="text-base font-bold text-slate-900">Análise de Viabilidade por Equipamento</h2>
                </div>

                <div className="overflow-x-auto min-h-[280px]">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-slate-100 text-xs font-bold text-slate-800 bg-slate-50/50">
                                <th className="p-4 pl-6">Equipamento</th>
                                <th className="p-4 text-center">Qtd. Total</th>
                                <th className="p-4 text-center">Dias Alugado (Mês)</th>
                                <th className="p-4">Receita Gerada (Mês)</th>
                                <th className="p-4 text-center">Índice de Quebra (%)</th>
                                <th className="p-4 pr-6 text-center">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-xs">
                            {analiseViabilidade.map((item, idx) => (
                                <tr key={idx} className="hover:bg-slate-50/60 transition-all h-14">
                                    <td className="p-4 pl-6 font-bold text-slate-900">{item.equipamento}</td>
                                    <td className="p-4 text-center font-bold text-slate-800">{item.qtdTotal}</td>
                                    <td className="p-4 text-center font-bold text-slate-700">{item.diasAlugado}</td>
                                    <td className="p-4 font-bold text-slate-900">{item.receitaGerada}</td>
                                    <td className={`p-4 text-center ${item.quebraCor}`}>{item.indiceQuebra}</td>
                                    <td className={`p-4 pr-6 text-center ${item.statusCor}`}>{item.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* RODAPÉ DE PAGINAÇÃO */}
                <div className="p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                    <span>Mostrando 1 a 5 de 142 Lançamentos</span>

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