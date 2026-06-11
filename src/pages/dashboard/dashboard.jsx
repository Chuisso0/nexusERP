import { useState } from "react";
// 1. CORRIGIDO: Adicionado o registerLocale no import do datepicker
import DatePicker, { registerLocale } from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { ptBR } from "date-fns/locale/pt-BR";
import { Link } from "react-router-dom";

// IMPORTANDO OS ÍCONES CORRESPONDENTES DO LUCIDE
import { DollarSign, FileText, Box, Users, UserPlus, FilePlus, BarChart2, MoreVertical, Clock } from "lucide-react";

// CORRIGIDO: IMPORTANDO OS COMPONENTES DO RECHARTS PARA OS GRÁFICOS FUNCIONAREM
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from "recharts";

registerLocale("pt-BR", ptBR);

// CORRIGIDO: DECLARAÇÃO DOS DADOS DOS GRÁFICOS (MOCKADOS)
const dadosFaturamento = [
    { data: "01/05", valor: 1000 },
    { data: "08/05", valor: 5500 },
    { data: "15/05", valor: 12000 },
    { data: "22/05", valor: 19800 },
    { data: "31/05", valor: 28750 },
];

const dadosStatus = [
    { name: "Ativos", value: 40, color: "#a855f7" },
    { name: "A vencer", value: 25, color: "#15803d" },
    { name: "Vencidos", value: 15, color: "#eab308" },
    { name: "Finalizados", value: 20, color: "#64748b" },
];

const contratosRecentes = [
    { id: "CT-00001", cliente: "Pedro Almeida", produto: "Betoneira 400L", periodo: "01/05/2026 - 31/05/2026", status: "Ativo", corStatus: "text-emerald-600 font-bold" },
    { id: "CT-00002", cliente: "Pedro Almeida", produto: "Betoneira 400L", periodo: "10/05/2026 - 10/06/2026", status: "A vencer", corStatus: "text-amber-500 font-bold" },
    { id: "CT-00003", cliente: "Pedro Almeida", produto: "Betoneira 400L", periodo: "15/04/2026 - 15/05/2026", status: "Vencido", corStatus: "text-rose-600 font-bold" },
    { id: "CT-00004", cliente: "Pedro Almeida", produto: "Betoneira 400L", periodo: "01/04/2026 - 01/05/2026", status: "Finalizado", corStatus: "text-slate-400 font-medium" },
];

export default function Dashboard() {
    const [dataFiltro, setDataFiltro] = useState(new Date());

    return (
        <div className="ml-5 p-0">
            {/* CABEÇALHO DO DASHBOARD */}
            <div id="header" className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-black text-3xl font-bold">Dashboard</h1>
                    <p className="text-gray-700 text-sm font-semibold tracking-wider uppercase mt-1">
                        Visão Geral do Mês
                    </p>
                </div>

                {/* CAMPO DAS DATAS */}
                <div>
                    <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-slate-200 shadow-sm">
                        <span className="text-sm grayscale opacity-90">📅</span>
                        <DatePicker
                            selected={dataFiltro}
                            onChange={(date) => setDataFiltro(date)}

                            // Define o idioma como Português do Brasil
                            locale="pt-BR"

                            // Formato direto sem espaços ou caracteres especiais interpretados
                            dateFormat="MMMM/yyyy"

                            // Mantém o pop-up mostrando apenas os meses/anos, sem os dias
                            showMonthYearPicker

                            // Estilização para casar com o tema claro
                            className="bg-transparent text-slate-700 font-semibold outline-none w-32 text-sm cursor-pointer capitalize focus:text-purple-600 transition-all"
                        />
                    </div>
                </div>
            </div>


            {/* RESUMOS (Agora organizados em 4 colunas com Grid e flexbox) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

                {/* FATURAMENTO DO MES */}
                <div className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center shrink-0">
                        <DollarSign size={22} strokeWidth={2.5} />
                    </div>
                    <div className="flex flex-col">
                        <h3 className="text-gray-500 text-xs font-semibold uppercase tracking-wider">Faturamento do Mês</h3>
                        <span className="text-lg font-bold text-black mt-0.5">R$ XX.XXX,XX</span>
                    </div>
                </div>

                {/* CONTRATOS ATIVOS */}
                <div className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-700 text-white rounded-full flex items-center justify-center shrink-0">
                        <FileText size={22} strokeWidth={2.5} />
                    </div>
                    <div className="flex flex-col">
                        <h3 className="text-gray-500 text-xs font-semibold uppercase tracking-wider">Contratos Ativos</h3>
                        <span className="text-lg font-bold text-black mt-0.5">XX</span>
                    </div>
                </div>

                {/* PRODUTOS LOCADOS */}
                <div className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-amber-500 text-white rounded-full flex items-center justify-center shrink-0">
                        <Box size={22} strokeWidth={2.5} />
                    </div>
                    <div className="flex flex-col">
                        <h3 className="text-gray-500 text-xs font-semibold uppercase tracking-wider">Produtos Locados</h3>
                        <span className="text-lg font-bold text-black mt-0.5">XX</span>
                    </div>
                </div>

                {/* CLIENTES ATIVOS */}
                <div className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-700 text-white rounded-full flex items-center justify-center shrink-0">
                        <Users size={22} strokeWidth={2.5} />
                    </div>
                    <div className="flex flex-col">
                        <h3 className="text-gray-500 text-xs font-semibold uppercase tracking-wider">Clientes Ativos</h3>
                        <span className="text-lg font-bold text-black mt-0.5">XX</span>
                    </div>
                </div>
            </div>


            {/* SEÇÃO INFERIOR: GRÁFICOS E ATALHOS */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mt-6">

                {/* 1. SEÇÃO: GRÁFICO DE FATURAMENTO (Ocupa 2 colunas) */}
                <div className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-sm lg:col-span-2 flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-black font-bold text-lg">Faturamento</h2>
                        <select className="bg-slate-50 border border-slate-200 text-slate-600 text-xs font-medium rounded-lg px-2.5 py-1.5 outline-none cursor-pointer">
                            <option>Este mês</option>
                            <option>Este ano</option>
                        </select>
                    </div>

                    {/* Gráfico de Linha Responsivo */}
                    <div className="w-full h-52 text-xs">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={dadosFaturamento} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="corFaturamento" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="data" stroke="#94a3b8" />
                                <YAxis stroke="#94a3b8" tickFormatter={(value) => `R$ ${value >= 1000 ? value / 1000 + 'k' : value}`} />
                                <Tooltip formatter={(value) => [`R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`, 'Faturamento']} />
                                <Area type="monotone" dataKey="valor" stroke="#6b21a8" strokeWidth={3} fillOpacity={1} fill="url(#corFaturamento)" dot={{ r: 4, strokeWidth: 2, fill: "#6b21a8" }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* 2. SEÇÃO: CONTRATOS POR STATUS (Gráfico de Rosca) */}
                <div className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-sm flex flex-col">
                    <h2 className="text-black font-bold text-lg mb-4">Contratos por Status</h2>

                    <div className="flex items-center justify-between h-full gap-2">
                        {/* Gráfico de Pizza/Rosca */}
                        <div className="w-1/2 h-36 relative flex items-center justify-center">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={dadosStatus} cx="50%" cy="50%" innerRadius={38} outerRadius={50} paddingAngle={0} dataKey="value">
                                        {dadosStatus.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                            {/* Texto Centralizado dentro da Rosca */}
                            <div className="absolute flex flex-col items-center justify-center">
                                <span className="text-xl font-bold text-black leading-none">XX</span>
                                <span className="text-[10px] text-slate-400 font-medium mt-0.5">Total</span>
                            </div>
                        </div>

                        {/* Legendas Laterais */}
                        <div className="flex flex-col gap-2 w-1/2 text-[11px]">
                            {dadosStatus.map((item, index) => (
                                <div key={index} className="flex items-start gap-1.5">
                                    <span className="w-2.5 h-2.5 rounded-full shrink-0 mt-0.5" style={{ backgroundColor: item.color }}></span>
                                    <div className="flex flex-col">
                                        <span className="font-semibold text-slate-700 leading-tight">{item.name}</span>
                                        <span className="text-slate-400">XX (XX,X%)</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 3. SEÇÃO: ATALHOS RÁPIDOS */}
                <div className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-sm flex flex-col gap-3">
                    <h2 className="text-black font-bold text-lg mb-1">Atalhos Rápidos</h2>

                    {/* Botão Cadastrar Produto */}
                    <button className="w-full flex items-center gap-3 p-3 bg-amber-50 hover:bg-amber-100/70 border border-amber-100 rounded-xl transition-all text-left group">
                        <Link to="/cad-produtos" className="flex items-center gap-3 w-full">
                            <div className="w-8 h-8 bg-amber-500 text-white rounded-lg flex items-center justify-center shrink-0">
                                <Box size={18} />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xs font-bold text-amber-800">Cadastrar Produto</span>
                                <span className="text-[10px] text-amber-600 font-medium">Adicione um novo produto</span>
                            </div>
                        </Link>
                    </button>

                    {/* Botão Cadastrar Cliente */}
                    <button className="w-full flex items-center gap-3 p-3 bg-blue-50 hover:bg-blue-100/70 border border-blue-100 rounded-xl transition-all text-left group">
                        <Link to="/cad-clientes" className="flex items-center gap-3 w-full">
                            <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center shrink-0">
                                <UserPlus size={18} />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xs font-bold text-blue-800">Cadastrar Cliente</span>
                                <span className="text-[10px] text-blue-600 font-medium">Adicione um novo cliente</span>
                            </div>
                        </Link>
                    </button>

                    {/* Botão Gerar Contrato */}
                    <button className="w-full flex items-center gap-3 p-3 bg-emerald-50 hover:bg-emerald-100/70 border border-emerald-100 rounded-xl transition-all text-left group">
                        <Link to="/nova-locacao" className="flex items-center gap-3 w-full">
                            <div className="w-8 h-8 bg-emerald-600 text-white rounded-lg flex items-center justify-center shrink-0">
                                <FilePlus size={18} />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xs font-bold text-emerald-800">Gerar Contrato</span>
                                <span className="text-[10px] text-emerald-600 font-medium">Criar contrato de locação</span>
                            </div>
                        </Link>
                    </button>

                    {/* Botão Relatório do Mês */}
                    <button className="w-full flex items-center gap-3 p-3 bg-purple-50 hover:bg-purple-100/70 border border-purple-100 rounded-xl transition-all text-left group">
                        <Link to="/rel-financeiros" className="flex items-center gap-3 w-full">
                            <div className="w-8 h-8 bg-purple-600 text-white rounded-lg flex items-center justify-center shrink-0">
                                <BarChart2 size={18} />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xs font-bold text-purple-800">Relatório do Mês</span>
                                <span className="text-[10px] text-purple-600 font-medium">Ver desempenho mensal</span>
                            </div>
                        </Link>
                    </button>
                </div>

            </div>

            {/* SEÇÃO: CONTRATOS RECENTES E PAGAMENTOS DO MÊS */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mt-6 mb-6">

                {/* 1. TABELA DE CONTRATOS RECENTES (Ocupa 3 colunas) */}
                <div className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-sm lg:col-span-3 overflow-x-auto">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-black font-bold text-lg">Contratos Recentes</h2>
                        <Link to="/mov-contratos" className="text-purple-600 text-xs font-bold hover:text-purple-700 transition-all">
                            Ver Todos
                        </Link>
                    </div>

                    <table className="w-full text-left text-sm border-collapse">
                        <thead>
                            <tr className="border-b border-slate-100 text-slate-400 font-semibold text-xs uppercase tracking-wider">
                                <th className="pb-3 font-semibold">Contrato</th>
                                <th className="pb-3 font-semibold">Cliente</th>
                                <th className="pb-3 font-semibold">Produto</th>
                                <th className="pb-3 font-semibold">Período</th>
                                <th className="pb-3 font-semibold">Status</th>
                                <th className="pb-3 text-right"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {contratosRecentes.map((contrato, index) => (
                                <tr key={index} className="text-slate-700 hover:bg-slate-50/50 transition-all group">
                                    <td className="py-3.5 font-medium text-slate-900">{contrato.id}</td>
                                    <td className="py-3.5">{contrato.cliente}</td>
                                    <td className="py-3.5 text-slate-500">{contrato.produto}</td>
                                    <td className="py-3.5 text-slate-500 text-xs">{contrato.periodo}</td>
                                    <td className="py-3.5 text-xs">
                                        <span className={contrato.corStatus}>{contrato.status}</span>
                                    </td>
                                    <td className="py-3.5 text-right text-slate-400 group-hover:text-slate-600 cursor-pointer">
                                        <MoreVertical size={16} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* 2. CARD: PAGAMENTOS DO MÊS */}
                <div className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-black font-bold text-lg">Pagamentos do Mês</h2>
                            <Link to="/mov-financeiro" className="text-purple-600 text-xs font-bold hover:text-purple-700 transition-all">
                                Ver Todos
                            </Link>
                        </div>

                        {/* Lista de Pagamentos */}
                        <div className="flex flex-col divide-y divide-slate-100">

                            {/* Recebidos */}
                            <div className="flex items-center justify-between py-4 first:pt-0">
                                <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center shrink-0 border border-emerald-100">
                                        <FileText size={18} />
                                    </div>
                                    <span className="text-sm font-semibold text-slate-700">Recebidos</span>
                                </div>
                                <span className="text-sm font-bold text-black">R$ xx.xxx,xx</span>
                            </div>

                            {/* A Receber */}
                            <div className="flex items-center justify-between py-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center shrink-0 border border-amber-100">
                                        <FileText size={18} />
                                    </div>
                                    <span className="text-sm font-semibold text-slate-700">A Receber</span>
                                </div>
                                <span className="text-sm font-bold text-black">R$ xx.xxx,xx</span>
                            </div>

                            {/* Atrasados */}
                            <div className="flex items-center justify-between py-4 last:pb-0">
                                <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 bg-rose-50 text-rose-600 rounded-lg flex items-center justify-center shrink-0 border border-rose-100">
                                        <Clock size={18} />
                                    </div>
                                    <span className="text-sm font-semibold text-slate-700">Atrasados</span>
                                </div>
                                <span className="text-sm font-bold text-black">R$ xx.xxx,xx</span>
                            </div>

                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}