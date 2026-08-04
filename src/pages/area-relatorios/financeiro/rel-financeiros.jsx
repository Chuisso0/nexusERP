import { useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowLeft,
    Calendar,
    Download,
    TrendingUp,
    CheckCircle2,
    AlertTriangle,
    Percent
} from "lucide-react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell
} from "recharts";

// Importação do seu componente reutilizável CountUp
import CountUp from "../../../components/contup/contup";

export default function RelFinanceiro() {
    // ESTADOS DE DATA PARA O SELETOR LIMPO HTML5
    const [dataInicio, setDataInicio] = useState("2026-05-01");
    const [dataFim, setDataFim] = useState("2026-05-31");

    // DADOS MOCKADOS PARA O GRÁFICO DE BARRAS (MÊS A MÊS)
    const dadosBarraMes = [
        { mes: "Jan/2026", emitido: 28000, recebido: 26500 },
        { mes: "Fev/2026", emitido: 32400, recebido: 29000 },
        { mes: "Mar/2026", emitido: 35600, recebido: 31800 },
        { mes: "Abr/2026", emitido: 29200, recebido: 27200 },
        { mes: "Mai/2026", emitido: 29000, recebido: 27300 }
    ];

    // DADOS MOCKADOS PARA O GRÁFICO DE ROSCA (DONUT CATEGORIAS)
    const dadosDonutCategoria = [
        { name: "Betoneiras", valor: 54350, percent: "35%", color: "#9333ea" }, // Roxo
        { name: "Andaimes", valor: 38800, percent: "25%", color: "#3b82f6" },   // Azul
        { name: "Ferramenta Elétrica", valor: 31000, percent: "20%", color: "#10b981" }, // Verde
        { name: "Compactadores", valor: 18600, percent: "12%", color: "#eab308" }, // Amarelo
        { name: "Outros", valor: 12450, percent: "8%", color: "#64748b" }       // Cinza
    ];

    // DADOS MOCKADOS DA TABELA ANUAL
    const resumoAnual = [
        { mes: "Jan/2026", contratos: 45, emitido: "R$ 28.000,00", recebido: "R$ 26.500,00", inadimplenciaR: "R$ 1.500,00", inadimplenciaP: "5,3%" },
        { mes: "Fev/2026", contratos: 45, emitido: "R$ 28.000,00", recebido: "R$ 26.500,00", inadimplenciaR: "R$ 1.500,00", inadimplenciaP: "5,3%" },
        { mes: "Mar/2026", contratos: 45, emitido: "R$ 28.000,00", recebido: "R$ 26.500,00", inadimplenciaR: "R$ 1.500,00", inadimplenciaP: "5,3%" },
        { mes: "Abr/2026", contratos: 45, emitido: "R$ 28.000,00", recebido: "R$ 26.500,00", inadimplenciaR: "R$ 1.500,00", inadimplenciaP: "5,3%" },
        { mes: "Mai/2026", contratos: 45, emitido: "R$ 28.000,00", recebido: "R$ 26.500,00", inadimplenciaR: "R$ 1.500,00", inadimplenciaP: "5,3%" }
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
                        <h1 className="text-black text-3xl font-bold tracking-tight">Relatórios Financeiros</h1>
                        <p className="text-gray-500 text-xs font-semibold tracking-wider uppercase mt-1">
                            ANÁLISES ESTRATÉGICAS E KPIs DO NEGÓCIO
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

            {/* 2. CARDS SUPERIORES DE KPIS COM COUNTUP APLICADO */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

                {/* Card 1: Faturamento Acumulado */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center shrink-0">
                        <TrendingUp size={22} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">Faturamento Acumulado (Bruto)</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">
                            <CountUp target={155200} prefix="R$ " isCurrency={true} />
                        </span>
                        <span className="text-[10px] text-purple-600 font-bold mt-0.5">Total de Contratos no Período</span>
                    </div>
                </div>

                {/* Card 2: Total Recebido */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shrink-0">
                        <CheckCircle2 size={22} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">Total Recebido (Pago)</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">
                            <CountUp target={18630} prefix="R$ " isCurrency={true} />
                        </span>
                        <span className="text-[10px] text-emerald-600 font-bold mt-0.5">Este Mês</span>
                    </div>
                </div>

                {/* Card 3: Inadimplência Histórica */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-rose-100 text-rose-500 rounded-full flex items-center justify-center shrink-0">
                        <AlertTriangle size={22} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">Inadimplência Histórica</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">
                            <CountUp target={8900} prefix="R$ " isCurrency={true} />
                        </span>
                        <span className="text-[10px] text-rose-600 font-bold mt-0.5">Índice 5,7%</span>
                    </div>
                </div>

                {/* Card 4: Margem Operacional Média */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                        <Percent size={22} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">Margem Operacional Média</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">
                            <CountUp target={62} suffix="%" />
                        </span>
                        <span className="text-[10px] text-blue-600 font-bold mt-0.5">Sobre o Faturamento Bruto</span>
                    </div>
                </div>

            </div>

            {/* 3. SEÇÃO DOS DOIS GRÁFICOS (SIDE BY SIDE) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">

                {/* GRÁFICO 1: BARRAS */}
                <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between min-h-[360px]">
                    <div>
                        <h2 className="text-base font-bold text-slate-900">
                            Faturamento Recebido vs. Valor Recebido Mês a Mês
                        </h2>

                        <div className="flex items-center gap-6 mt-3 mb-4 text-xs font-semibold">
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-purple-600"></span>
                                <span className="text-slate-600">Faturamento Emitido</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                                <span className="text-slate-600">Valor Recebido</span>
                            </div>
                        </div>
                    </div>

                    <div className="w-full h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={dadosBarraMes} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="mes" tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
                                <Tooltip
                                    formatter={(value) => `R$ ${value.toLocaleString("pt-BR")}`}
                                    contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0", fontSize: "12px" }}
                                />
                                <Bar dataKey="emitido" fill="#9333ea" radius={[6, 6, 0, 0]} maxBarSize={32} />
                                <Bar dataKey="recebido" fill="#10b981" radius={[6, 6, 0, 0]} maxBarSize={32} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* GRÁFICO 2: ROSCA (DONUT) */}
                <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between min-h-[360px]">
                    <h2 className="text-base font-bold text-slate-900 mb-2">
                        Distribuição de Faturamento Por Categoria
                    </h2>

                    <div className="flex flex-col md:flex-row items-center justify-between gap-6 my-auto">

                        <div className="relative w-44 h-44 flex items-center justify-center shrink-0">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={dadosDonutCategoria}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={55}
                                        outerRadius={80}
                                        paddingAngle={3}
                                        dataKey="valor"
                                    >
                                        {dadosDonutCategoria.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>

                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                                <span className="text-xs font-bold text-slate-900">R$ 155.200</span>
                                <span className="text-[10px] text-slate-400 font-semibold">Total</span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2.5 w-full">
                            {dadosDonutCategoria.map((cat, idx) => (
                                <div key={idx} className="flex items-center justify-between text-xs">
                                    <div className="flex items-center gap-2">
                                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: cat.color }}></span>
                                        <div className="flex flex-col">
                                            <span className="font-bold text-slate-800">{cat.name}</span>
                                            <span className="text-[10px] text-slate-400 font-medium">R$ {cat.valor.toLocaleString("pt-BR")},00</span>
                                        </div>
                                    </div>
                                    <span className="font-bold text-slate-900">{cat.percent}</span>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>

            </div>

            {/* 4. TABELA RESUMO CONSOLIDADO ANUAL */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden mb-6">
                <div className="p-5 border-b border-slate-100">
                    <h2 className="text-base font-bold text-slate-900">Resumo Consolidado Anual</h2>
                </div>

                <div className="overflow-x-auto max-h-[300px] overflow-y-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-slate-100 text-xs font-bold text-slate-800 bg-slate-50/50 sticky top-0 bg-white z-10">
                                <th className="p-4 pl-6">Mês/Ano</th>
                                <th className="p-4 text-center">Contratos Fechados</th>
                                <th className="p-4">Total Emitido</th>
                                <th className="p-4">Total Recebido</th>
                                <th className="p-4">Inadimplência (R$)</th>
                                <th className="p-4 pr-6 text-center">Inadimplência (%)</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-xs">
                            {resumoAnual.map((row, idx) => (
                                <tr key={idx} className="hover:bg-slate-50/60 transition-all h-12">
                                    <td className="p-4 pl-6 font-bold text-slate-800">{row.mes}</td>
                                    <td className="p-4 text-center font-bold text-slate-800">{row.contratos}</td>
                                    <td className="p-4 font-bold text-slate-800">{row.emitido}</td>
                                    <td className="p-4 font-bold text-slate-800">{row.recebido}</td>
                                    <td className="p-4 font-bold text-slate-800">{row.inadimplenciaR}</td>
                                    <td className="p-4 pr-6 text-center font-bold text-rose-600">{row.inadimplenciaP}</td>
                                </tr>
                            ))}
                        </tbody>
                        <tfoot>
                            <tr className="border-t-2 border-slate-200 bg-slate-50 font-bold text-xs text-slate-900">
                                <td className="p-4 pl-6 uppercase tracking-wider">Total Geral</td>
                                <td className="p-4 text-center">252</td>
                                <td className="p-4 text-purple-700">R$155.200,00</td>
                                <td className="p-4 text-emerald-700">R$141.800,00</td>
                                <td className="p-4 text-rose-700">R$13.400,00</td>
                                <td className="p-4 pr-6 text-center text-rose-600">26,5%</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>

        </div>
    );
}