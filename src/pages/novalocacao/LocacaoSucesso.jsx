import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Copy, User, DollarSign, Calendar as CalendarIcon, Download, Plus, Home } from "lucide-react";

export default function LocacaoSucesso({ contrato, onNovaLocacao }) {
    const [copiado, setCopiado] = useState(false);

    const handleCopiarId = () => {
        navigator.clipboard.writeText(String(contrato.id));
        setCopiado(true);
        setTimeout(() => setCopiado(false), 2000);
    };

    return (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-8 lg:p-12 flex flex-col items-center text-center animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-lime-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-lime-200 mb-4">
                <Check size={36} strokeWidth={3} />
            </div>

            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                Contrato Gerado com Sucesso
            </h2>
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mt-1 mb-8">
                SUA LOCAÇÃO FOI REGISTRADA COM SUCESSO NO SISTEMA
            </p>

            <div className="w-full max-w-xl bg-purple-50/50 border border-purple-200/80 rounded-2xl p-5 flex items-center justify-center gap-4 mb-8">
                <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center font-bold text-lg shrink-0">
                    #
                </div>
                <div className="flex flex-col text-left">
                    <span className="text-[11px] font-bold text-slate-700">ID da Locação (Código do Recibo)</span>
                    <span className="text-2xl font-black text-purple-600 tracking-wider">LOC-{String(contrato.id).padStart(6, "0")}</span>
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

            <div className="w-full max-w-3xl flex flex-col items-start gap-2 mb-8">
                <span className="text-xs font-bold text-slate-800">Resumo da Locação</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 w-full">
                    <div className="p-4 bg-white border border-slate-200 rounded-2xl flex items-center gap-3 shadow-sm">
                        <div className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center shrink-0">
                            <User size={18} />
                        </div>
                        <div className="flex flex-col text-left min-w-0">
                            <span className="text-[10px] font-bold text-slate-400">Cliente</span>
                            <span className="text-xs font-bold text-slate-900 truncate">{contrato.cliente}</span>
                        </div>
                    </div>

                    <div className="p-4 bg-white border border-slate-200 rounded-2xl flex items-center gap-3 shadow-sm">
                        <div className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center shrink-0">
                            <DollarSign size={18} />
                        </div>
                        <div className="flex flex-col text-left min-w-0">
                            <span className="text-[10px] font-bold text-slate-400">Valor Total</span>
                            <span className="text-xs font-bold text-slate-900 truncate">
                                R$ {Number(contrato.valorTotal).toFixed(2).replace(".", ",")}
                            </span>
                        </div>
                    </div>

                    <div className="p-4 bg-white border border-slate-200 rounded-2xl flex items-center gap-3 shadow-sm">
                        <div className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center shrink-0">
                            <CalendarIcon size={18} />
                        </div>
                        <div className="flex flex-col text-left min-w-0">
                            <span className="text-[10px] font-bold text-slate-400">Data de Vencimento</span>
                            <span className="text-xs font-bold text-slate-900">{contrato.vencimento}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3.5 w-full max-w-2xl mb-4">
                <button
                    type="button"
                    className="flex-1 min-w-[200px] py-3 px-4 bg-white border border-purple-600 text-purple-600 rounded-2xl hover:bg-purple-50 transition-all font-bold text-xs flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                    <Download size={18} />
                    <div className="flex flex-col text-left">
                        <span>Baixar Contrato</span>
                        <span className="text-[9px] text-purple-400 font-normal">Arquivo PDF</span>
                    </div>
                </button>

                <button
                    type="button"
                    className="flex-1 min-w-[200px] py-3 px-4 bg-white border border-purple-600 text-purple-600 rounded-2xl hover:bg-purple-50 transition-all font-bold text-xs flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                    <Download size={18} />
                    <div className="flex flex-col text-left">
                        <span>Baixar Recibo</span>
                        <span className="text-[9px] text-purple-400 font-normal">Comprovante Financeiro</span>
                    </div>
                </button>

                <button
                    type="button"
                    onClick={onNovaLocacao}
                    className="flex-1 min-w-[200px] py-3 px-4 bg-purple-600 text-white rounded-2xl hover:bg-purple-700 transition-all font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-purple-900/20 cursor-pointer"
                >
                    <Plus size={18} />
                    <div className="flex flex-col text-left">
                        <span>Nova Locação</span>
                        <span className="text-[9px] text-purple-200 font-normal">Iniciar Novo Atendimento</span>
                    </div>
                </button>
            </div>

            <Link
                to="/"
                className="px-6 py-2 bg-white border border-slate-200 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50 transition-all shadow-sm inline-flex items-center gap-2 mt-2"
            >
                <Home size={15} />
                Voltar ao início
            </Link>
        </div>
    );
}