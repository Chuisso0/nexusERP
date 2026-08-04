import { useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowLeft,
    Calendar,
    Download,
    Users,
    Repeat,
    UserPlus,
    AlertTriangle,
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
    PieChart,
    Pie,
    Cell
} from "recharts";

// 1. CORREÇÃO: Importando com Letra Maiúscula (PascalCase)
import CountUp from "../../../components/contup/contup";

export default function RelClientes() {
    // ESTADOS DE DATA PARA O SELETOR HTML5
    const [dataInicio, setDataInicio] = useState("2026-05-01");
    const [dataFim, setDataFim] = useState("2026-05-31");

    // DADOS MOCKADOS PARA O GRÁFICO DE BARRAS HORIZONTAIS (MELHORES CLIENTES)
    const dadosMelhoresClientes = [
        { cliente: "Construtora Silva Ltda", valor: 24500 },
        { cliente: "João da Silva Santos", valor: 18200 },
        { cliente: "Engenharia Matos", valor: 15100 },
        { cliente: "Casa & Obra Construções", valor: 11800 },
        { cliente: "Carlos Alberto Pereira", valor: 8750 }
    ];

    // DADOS MOCKADOS PARA O GRÁFICO DONUT (PF VS PJ)
    const dadosTipoCliente = [
        { name: "Pessoa Jurídica / Empresas (CNPJ)", total: 59, percent: "70%", color: "#9333ea" }, // Roxo
        { name: "Pessoa Física / Autônomos (CPF)", total: 25, percent: "30%", color: "#3b82f6" }     // Azul
    ];

    // DADOS MOCKADOS DA TABELA DE ANÁLISE DE CLIENTES
    const analiseClientes = [
        {
            cliente: "Construtora Silva LTDA",
            tipo: "CNPJ",
            totalContratos: "14 Contratos",
            totalPago: "R$24.500,00",
            avariados: 0,
            statusCredito: "Bom Pagador",
            badgeCor: "text-emerald-600 font-bold"
        },
        {
            cliente: "Joao da Silva Santos",
            tipo: "CPF",
            totalContratos: "8 Contratos",
            totalPago: "R$18.200,00",
            avariados: 1,
            statusCredito: "Bom Pagador",
            badgeCor: "text-emerald-600 font-bold"
        },
        {
            cliente: "Pedro Alencar de Souza",
            tipo: "CPF",
            totalContratos: "3 Contratos",
            totalPago: "R$4.100,00",
            avariados: 2,
            statusCredito: "Risco/Avarias",
            badgeCor: "text-amber-600 font-bold"
        },
        {
            cliente: "Casa & Obra Construções",
            tipo: "CNPJ",
            totalContratos: "5 Contratos",
            totalPago: "R$11.800,00",
            avariados: 2,
            statusCredito: "Atenção/Avarias",
            badgeCor: "text-amber-500 font-bold"
        },
        {
            cliente: "Marcos Oliveira",
            tipo: "CPF",
            totalContratos: "1 Contrato",
            totalPago: "R$1.200,00",
            avariados: 0,
            statusCredito: "Inadimplente",
            badgeCor: "text-rose-600 font-bold"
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
                        <h1 className="text-black text-3xl font-bold tracking-tight">Relatórios de Clientes</h1>
                        <p className="text-gray-500 text-xs font-semibold tracking-wider uppercase mt-1">
                            ANÁLISES DE COMPORTAMENTO, RETENÇÃO E INADIMPLÊNCIA DE LOCATÁRIOS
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

            {/* 2. CARDS SUPERIORES DE KPIS COM COUNTUP CORRIGIDO */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

                {/* Card 1: Clientes Ativos */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center shrink-0">
                        <Users size={22} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">Clientes Ativos no Período</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">
                            <CountUp target={84} suffix=" Clientes" />
                        </span>
                        <span className="text-[10px] text-slate-400 font-semibold mt-0.5">Tiveram pelo menos 1 contrato</span>
                    </div>
                </div>

                {/* Card 2: Taxa de Retenção */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shrink-0">
                        <Repeat size={22} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">Taxa de Retenção (Fidelidade)</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">
                            <CountUp target={65} suffix="%" />
                        </span>
                        <span className="text-[10px] text-emerald-600 font-bold mt-0.5">Voltaram a alugar Novamente</span>
                    </div>
                </div>

                {/* Card 3: Novos Clientes */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                        <UserPlus size={22} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">Novos Clientes Cadastrados</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">
                            <CountUp target={12} suffix=" Cadastros" />
                        </span>
                        <span className="text-[10px] text-blue-600 font-bold mt-0.5">Crescimento de base</span>
                    </div>
                </div>

                {/* Card 4: Clientes Inadimplentes */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-rose-100 text-rose-500 rounded-full flex items-center justify-center shrink-0">
                        <AlertTriangle size={22} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">Clientes Inadimplentes</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">
                            <CountUp target={5} suffix=" Clientes" />
                        </span>
                        <span className="text-[10px] text-rose-600 font-bold mt-0.5">Com faturas em atraso</span>
                    </div>
                </div>

            </div>

            {/* 3. SEÇÃO DOS DOIS GRÁFICOS (SIDE BY SIDE) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">

                {/* GRÁFICO 1: BARRAS HORIZONTAIS - Melhores Clientes por Faturamento */}
                <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between min-h-[360px]">
                    <h2 className="text-base font-bold text-slate-900 mb-4">
                        Melhores Clientes por Faturamento
                    </h2>

                    <div className="w-full h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                layout="vertical"
                                data={dadosMelhoresClientes}
                                margin={{ top: 0, right: 30, left: 40, bottom: 0 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                                <XAxis type="number" tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} />
                                <YAxis dataKey="cliente" type="category" tick={{ fontSize: 11, fill: "#334155" }} axisLine={false} tickLine={false} width={130} />
                                <Tooltip
                                    formatter={(value) => `R$ ${value.toLocaleString("pt-BR")}`}
                                    contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0", fontSize: "12px" }}
                                />
                                <Bar dataKey="valor" fill="#9333ea" radius={[0, 6, 6, 0]} barSize={16} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* GRÁFICO 2: ROSCA - Segmentação por Tipo de Cliente */}
                <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between min-h-[360px]">
                    <h2 className="text-base font-bold text-slate-900 mb-2">
                        Segmentação por Tipo de Cliente
                    </h2>

                    <div className="flex flex-col md:flex-row items-center justify-between gap-6 my-auto">

                        {/* Donut com Número Total ao Centro */}
                        <div className="relative w-44 h-44 flex items-center justify-center shrink-0">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={dadosTipoCliente}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={55}
                                        outerRadius={80}
                                        paddingAngle={3}
                                        dataKey="total"
                                    >
                                        {dadosTipoCliente.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>

                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                                <span className="text-base font-bold text-slate-900">84</span>
                                <span className="text-[10px] text-slate-400 font-semibold">Clientes Total</span>
                            </div>
                        </div>

                        {/* Legendas PF / PJ */}
                        <div className="flex flex-col gap-4 w-full">
                            {dadosTipoCliente.map((cat, idx) => (
                                <div key={idx} className="flex items-center justify-between text-xs border-b border-slate-50 pb-2 last:border-none">
                                    <div className="flex items-center gap-2">
                                        <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: cat.color }}></span>
                                        <div className="flex flex-col">
                                            <span className="font-bold text-slate-800">{cat.name}</span>
                                            <span className="text-[10px] text-slate-400 font-medium">{cat.total} clientes</span>
                                        </div>
                                    </div>
                                    <span className="font-bold text-slate-900 text-sm">{cat.percent}</span>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>

            </div>

            {/* 4. TABELA DE ANÁLISE DE CLIENTES */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden mb-6">
                <div className="p-5 border-b border-slate-100">
                    <h2 className="text-base font-bold text-slate-900">Análise de Viabilidade por Equipamento</h2>
                </div>

                <div className="overflow-x-auto min-h-[280px]">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-slate-100 text-xs font-bold text-slate-800 bg-slate-50/50">
                                <th className="p-4 pl-6">Cliente</th>
                                <th className="p-4 text-center">Tipo (CPF/CNPJ)</th>
                                <th className="p-4 text-center">Total de Contratos</th>
                                <th className="p-4">Total Pago Acumulado</th>
                                <th className="p-4 text-center">Avarias Cometidas</th>
                                <th className="p-4 pr-6 text-center">Status de Crédito</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-xs">
                            {analiseClientes.map((item, idx) => (
                                <tr key={idx} className="hover:bg-slate-50/60 transition-all h-14">
                                    <td className="p-4 pl-6 font-bold text-slate-900">{item.cliente}</td>
                                    <td className="p-4 text-center font-bold text-slate-600">{item.tipo}</td>
                                    <td className="p-4 text-center font-bold text-slate-800">{item.totalContratos}</td>
                                    <td className="p-4 font-bold text-slate-900">{item.totalPago}</td>
                                    <td className="p-4 text-center font-bold text-slate-800">{item.avariados}</td>
                                    <td className={`p-4 pr-6 text-center ${item.badgeCor}`}>{item.statusCredito}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* RODAPÉ DE PAGINAÇÃO DA TABELA */}
                <div className="p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                    <span>Mostrando 1 a 5 de 84 Clientes</span>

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