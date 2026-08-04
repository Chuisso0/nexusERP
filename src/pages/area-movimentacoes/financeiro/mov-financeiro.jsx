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
    Wallet
} from "lucide-react";

// COMPONENTE DO MODAL DE DAR BAIXA
function ModalDarBaixa({ item, isOpen, onClose, onConfirmar }) {
    const [valorParcela, setValorParcela] = useState(600.0);
    const [multaAtraso, setMultaAtraso] = useState(50.0);
    const [desconto, setDesconto] = useState(0.0);
    const [valorTotal, setValorTotal] = useState(650.0);

    // Carrega os dados da parcela selecionada quando o modal abre
    useEffect(() => {
        if (item) {
            const baseValor = Number(item.valorParcela?.replace("R$", "").replace(".", "").replace(",", ".").trim()) || 600;
            const baseMulta = item.status === "Atrasado" ? 50 : 0;

            setValorParcela(baseValor);
            setMultaAtraso(baseMulta);
            setDesconto(0);
            setValorTotal(baseValor + baseMulta);
        }
    }, [item, isOpen]);

    // Recalcula o Valor Total automaticamente ao mexer no Desconto ou Multa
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

    const handleFormSubmit = (e) => {
        e.preventDefault();
        onConfirmar({
            id: item.id,
            valorFinal: valorTotal,
            descontoAplicado: desconto,
            multaCobrada: multaAtraso
        });
    };

    return (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="bg-white w-full max-w-xl rounded-2xl border border-slate-100 shadow-2xl p-6 md:p-8 flex flex-col gap-6 animate-in zoom-in-95 duration-150">

                {/* TOPO DO MODAL */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div className="flex items-center gap-3.5">
                        <div className="w-12 h-12 bg-purple-600 text-white rounded-2xl flex items-center justify-center shadow-md shadow-purple-200 shrink-0">
                            <Wallet size={24} strokeWidth={2.2} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Confirmar Pagamento</h2>
                            <p className="text-xs font-semibold text-slate-400">Contrato: <span className="text-purple-600">{item.id}</span></p>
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

                {/* FORMULÁRIO */}
                <form onSubmit={handleFormSubmit} className="flex flex-col gap-5">

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {/* Valor da Parcela */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-bold text-slate-800">Valor da Parcela</label>
                            <input
                                type="text"
                                disabled
                                value={`R$ ${valorParcela.toFixed(2).replace(".", ",")}`}
                                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-600 font-bold text-sm outline-none shadow-xs cursor-not-allowed"
                            />
                        </div>

                        {/* Multa Por Atraso */}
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

                        {/* Valor Total */}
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

                    {/* Desconto / Abatimento */}
                    <div className="flex flex-col gap-1.5 max-w-xs">
                        <label className="text-xs font-bold text-slate-800">
                            Desconto/Abatimento de Multa (R$)
                        </label>
                        <input
                            type="number"
                            min="0"
                            max={valorParcela + multaAtraso}
                            value={desconto}
                            onChange={handleDescontoChange}
                            placeholder="0,00"
                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-slate-800 font-bold text-sm outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/10 transition-all shadow-xs"
                        />
                    </div>

                    <div className="border-t border-slate-100 my-1"></div>

                    {/* BOTÕES */}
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
                            className="px-6 py-2.5 bg-purple-600 text-white font-bold text-sm rounded-xl hover:bg-purple-700 shadow-md shadow-purple-900/20 active:translate-y-px transition-all cursor-pointer flex items-center justify-center gap-2 min-w-36"
                        >
                            <Check size={18} strokeWidth={2.5} />
                            Dar Baixa
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}

// COMPONENTE PRINCIPAL
export default function MovFinanceiro() {
    const [statusFiltro, setStatusFiltro] = useState("Todos");
    const [menuAberto, setMenuAberto] = useState(null);

    // ESTADOS PARA O MODAL DE BAIXA
    const [modalBaixaAberto, setModalBaixaAberto] = useState(false);
    const [itemParaBaixa, setItemParaBaixa] = useState(null);

    // ESTADOS DE DATA PARA O SELETOR HTML5
    const [dataInicio, setDataInicio] = useState("2026-05-01");
    const [dataFim, setDataFim] = useState("2026-05-31");

    // DADOS MOCKADOS DAS PARCELAS
    const [lancamentos, setLancamentos] = useState([
        {
            id: "LOC-2026-0000001",
            cliente: "Joao da Silva Santos",
            cpf: "000.546.684-55",
            vencimento: "25/06/2026",
            diaSemana: "Quinta-Feira",
            valorParcela: "R$ 630,00",
            formaPagamento: "Pix",
            status: "Pago",
            badgeExtra: null
        },
        {
            id: "LOC-2026-0000002",
            cliente: "Joao da Silva Santos",
            cpf: "000.546.684-55",
            vencimento: "28/06/2026",
            diaSemana: "Domingo",
            valorParcela: "R$ 450,00",
            formaPagamento: "Cartão de Crédito",
            status: "Atrasado",
            badgeExtra: "3 dias"
        },
        {
            id: "LOC-2026-0000004",
            cliente: "Joao da Silva Santos",
            cpf: "000.546.684-55",
            vencimento: "25/06/2026",
            diaSemana: "Quinta-Feira",
            valorParcela: "R$ 630,00",
            formaPagamento: "Dinheiro",
            status: "Pago",
            badgeExtra: null
        },
        {
            id: "LOC-2026-0000005",
            cliente: "Joao da Silva Santos",
            cpf: "000.546.684-55",
            vencimento: "28/06/2026",
            diaSemana: "Domingo",
            valorParcela: "R$ 450,00",
            formaPagamento: "Cartão de Débito",
            status: "Atrasado",
            badgeExtra: "3 dias"
        }
    ]);

    // FILTRAGEM DINÂMICA
    const lancamentosFiltrados = lancamentos.filter((item) => {
        if (statusFiltro === "Todos") return true;
        if (statusFiltro === "Pendentes") return item.status === "Pendente";
        if (statusFiltro === "Pagos") return item.status === "Pago";
        if (statusFiltro === "Atrasados") return item.status === "Atrasado";
        return true;
    });

    const toggleMenu = (id) => {
        setMenuAberto(menuAberto === id ? null : id);
    };

    // FUNÇÃO QUE PROCESSA A CONFIRMAÇÃO DA BAIXA NO MODAL
    const handleConfirmarBaixa = (dados) => {
        setLancamentos((prev) =>
            prev.map((item) =>
                item.id === dados.id
                    ? { ...item, status: "Pago", badgeExtra: null, valorParcela: `R$ ${dados.valorFinal.toFixed(2).replace(".", ",")}` }
                    : item
            )
        );
        alert(`Baixa do contrato ${dados.id} efetuada com sucesso!`);
        setModalBaixaAberto(false);
    };

    return (
        <div className="ml-5 p-2 animate-fade-in text-slate-900">

            {/* 1. CABEÇALHO DA PÁGINA */}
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

            {/* 2. CARDS SUPERIORES */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center shrink-0">
                        <ShoppingBag size={22} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">A Receber (Pendentes)</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">R$ 7.850,00</span>
                        <span className="text-[10px] text-emerald-600 font-bold mt-0.5">12 Parcelas Futuras</span>
                    </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shrink-0">
                        <Check size={22} strokeWidth={3} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">Total Recebido (Pago)</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">R$ 18.630,00</span>
                        <span className="text-[10px] text-emerald-600 font-bold mt-0.5">Este Mês</span>
                    </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-rose-100 text-rose-500 rounded-full flex items-center justify-center shrink-0">
                        <AlertTriangle size={22} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">Inadimplência (Atrasados)</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">R$ 3.450,00</span>
                        <span className="text-[10px] text-rose-600 font-bold mt-0.5">6 Parcelas Vencidas</span>
                    </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                        <BarChart2 size={22} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500">Faturamento Bruto</span>
                        <span className="text-xl font-bold text-black leading-tight mt-0.5">R$ 29.930,00</span>
                        <span className="text-[10px] text-blue-600 font-bold mt-0.5">Este Mês</span>
                    </div>
                </div>

            </div>

            {/* 3. CARD DE FILTROS E BUSCA */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm mb-6 flex flex-col gap-4">

                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex-1 min-w-[240px]">
                        <div className="relative">
                            <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                            <input
                                type="text"
                                placeholder="Buscar por contrato, cliente ou CPF..."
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

                {/* PÍLULAS DE FILTRO */}
                <div className="flex items-center gap-2 flex-wrap border-t border-slate-100 pt-3">
                    <button
                        type="button"
                        onClick={() => setStatusFiltro("Todos")}
                        className={`px-5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${statusFiltro === "Todos"
                                ? "bg-purple-600 text-white shadow-sm"
                                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                            }`}
                    >
                        Todos
                    </button>

                    <button
                        type="button"
                        onClick={() => setStatusFiltro("Pendentes")}
                        className={`px-5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${statusFiltro === "Pendentes"
                                ? "bg-amber-500 text-white border-amber-500"
                                : "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100"
                            }`}
                    >
                        Pendentes
                    </button>

                    <button
                        type="button"
                        onClick={() => setStatusFiltro("Pagos")}
                        className={`px-5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${statusFiltro === "Pagos"
                                ? "bg-emerald-600 text-white border-emerald-600"
                                : "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                            }`}
                    >
                        Pagos
                    </button>

                    <button
                        type="button"
                        onClick={() => setStatusFiltro("Atrasados")}
                        className={`px-5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${statusFiltro === "Atrasados"
                                ? "bg-rose-500 text-white border-rose-500"
                                : "bg-rose-50 text-rose-600 border-rose-200 hover:bg-rose-100"
                            }`}
                    >
                        Atrasados
                    </button>
                </div>

            </div>

            {/* 4. TABELA DE LANÇAMENTOS */}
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
                            {/* AQUI ESTAVA A MUDANÇA: Usando "lancamentosFiltrados" no lugar de "lancamentos" */}
                            {lancamentosFiltrados.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50/60 transition-all h-16">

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
                                            <span className="font-bold text-slate-800 text-xs">{item.vencimento}</span>
                                            <span className="text-[11px] text-slate-400 font-medium">{item.diaSemana}</span>
                                        </div>
                                    </td>

                                    <td className="p-4 font-bold text-slate-800 text-xs">
                                        {item.valorParcela}
                                    </td>

                                    <td className="p-4">
                                        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                                            {item.formaPagamento === "Pix" && (
                                                <>
                                                    <QrCode size={16} className="text-emerald-500" />
                                                    <span>Pix</span>
                                                </>
                                            )}
                                            {item.formaPagamento.includes("Cartão") && (
                                                <>
                                                    <CreditCard size={16} className="text-slate-500" />
                                                    <span>{item.formaPagamento}</span>
                                                </>
                                            )}
                                            {item.formaPagamento === "Dinheiro" && (
                                                <>
                                                    <DollarSign size={16} className="text-emerald-600" />
                                                    <span>Dinheiro</span>
                                                </>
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
                                                    {item.badgeExtra && (
                                                        <span className="px-2 py-0.5 rounded bg-rose-200 text-rose-800 font-bold text-[10px]">
                                                            {item.badgeExtra}
                                                        </span>
                                                    )}
                                                </>
                                            )}
                                        </div>
                                    </td>

                                    {/* MENU DE AÇÕES */}
                                    <td className="p-4 pr-6 text-center relative">
                                        <button
                                            type="button"
                                            onClick={() => toggleMenu(item.id)}
                                            className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-lg transition-all cursor-pointer"
                                        >
                                            <MoreVertical size={18} />
                                        </button>

                                        {menuAberto === item.id && (
                                            <div className="absolute right-6 top-12 w-48 bg-white rounded-xl shadow-xl border border-slate-100 p-1.5 z-50 flex flex-col gap-1 text-left animate-in fade-in zoom-in-95 duration-100">

                                                {/* BOTÃO DAR BAIXA (ABRE O MODAL) */}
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

                                                <button
                                                    type="button"
                                                    className="flex items-center gap-2 w-full px-2.5 py-1.5 text-xs text-slate-700 hover:bg-purple-50 hover:text-purple-700 rounded-lg font-semibold transition-all cursor-pointer"
                                                >
                                                    <FileText size={14} className="text-purple-600 shrink-0" />
                                                    <span>Gerar Recibo (PDF)</span>
                                                </button>

                                                <button
                                                    type="button"
                                                    className="flex items-center gap-2 w-full px-2.5 py-1.5 text-xs text-rose-600 hover:bg-rose-50 rounded-lg font-semibold transition-all cursor-pointer"
                                                >
                                                    <RotateCcw size={14} className="shrink-0" />
                                                    <span>Estornar Pagamento</span>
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

            {/* MODAL CONECTADO */}
            <ModalDarBaixa
                isOpen={modalBaixaAberto}
                item={itemParaBaixa}
                onClose={() => setModalBaixaAberto(false)}
                onConfirmar={handleConfirmarBaixa}
            />

        </div>
    );
}