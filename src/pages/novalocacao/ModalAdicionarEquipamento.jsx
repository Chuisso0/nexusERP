import { useState, useEffect, useRef } from "react";
import { Box, X, Loader2 } from "lucide-react";
import api from "../../services/api";

export default function ModalAdicionarEquipamento({ aberto, onClose, onAdicionar }) {
    const [buscaEquip, setBuscaEquip] = useState("");
    const [dropdownAberto, setDropdownAberto] = useState(false);
    const [sugestoes, setSugestoes] = useState([]);
    const [buscando, setBuscando] = useState(false);

    const [equipSelecionado, setEquipSelecionado] = useState(null);
    const [qtdEquip, setQtdEquip] = useState(1);
    const [valorUnit, setValorUnit] = useState(0);
    const [descontoEquip, setDescontoEquip] = useState(0);

    const itemFoiClicado = useRef(false);

    useEffect(() => {
        if (itemFoiClicado.current) {
            itemFoiClicado.current = false;
            return;
        }

        if (buscaEquip.trim().length < 2) {
            setSugestoes([]);
            setDropdownAberto(false);
            return;
        }

        setBuscando(true);
        const timer = setTimeout(async () => {
            try {
                const res = await api.get("/equipamentos/", {
                    params: { busca: buscaEquip.trim(), apenas_modelos: false }
                });
                setSugestoes(res.data);
                setDropdownAberto(true);
            } catch (err) {
                console.error("Erro ao buscar equipamentos:", err);
            } finally {
                setBuscando(false);
            }
        }, 300);

        return () => clearTimeout(timer);
    }, [buscaEquip]);

    if (!aberto) return null;

    const handleSelecionar = (item) => {
        if (item.status !== "Disponível") return;
        itemFoiClicado.current = true;
        setEquipSelecionado(item);
        setBuscaEquip(item.nome);
        setValorUnit(Number(item.valor) || 0);
        setDropdownAberto(false);
    };

    const valorTotalItem = (valorUnit * qtdEquip) * (1 - (Number(descontoEquip) || 0) / 100);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!equipSelecionado) {
            alert("Por favor, selecione um equipamento da lista.");
            return;
        }

        onAdicionar({
            id_equipamento: equipSelecionado.id_equipamento,
            nome: equipSelecionado.nome,
            unidades: Number(qtdEquip) || 1,
            valor_unitario: Number(valorUnit),
            desconto: Number(descontoEquip) || 0,
            valor: valorTotalItem
        });

        setBuscaEquip("");
        setEquipSelecionado(null);
        setQtdEquip(1);
        setValorUnit(0);
        setDescontoEquip(0);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="bg-white w-full max-w-xl rounded-2xl border border-slate-100 shadow-2xl p-6 md:p-8 flex flex-col gap-6 animate-in zoom-in-95 duration-150">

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
                        onClick={onClose}
                        className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all cursor-pointer"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="relative">
                        <label className="text-xs font-bold text-slate-800">Equipamento</label>
                        <div className="relative">
                            <input
                                type="text"
                                value={buscaEquip}
                                onChange={(e) => {
                                    setBuscaEquip(e.target.value);
                                    if (equipSelecionado && e.target.value !== equipSelecionado.nome) {
                                        setEquipSelecionado(null);
                                    }
                                }}
                                onFocus={() => sugestoes.length > 0 && setDropdownAberto(true)}
                                placeholder="Digite para buscar máquina ou lote..."
                                className="w-full mt-1 px-3 py-2 bg-white border border-slate-200 rounded-xl text-slate-800 font-bold text-sm outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/10 transition-all shadow-sm pr-9"
                                required
                            />
                            {buscando && (
                                <div className="absolute right-3 top-3.5 text-purple-600">
                                    <Loader2 size={16} className="animate-spin" />
                                </div>
                            )}
                        </div>

                        {dropdownAberto && buscaEquip && !equipSelecionado && (
                            <div className="absolute left-0 top-full mt-1 w-full bg-white rounded-xl shadow-xl border border-slate-200 z-50 overflow-hidden divide-y divide-slate-100 max-h-48 overflow-y-auto">
                                {sugestoes.length > 0 ? (
                                    sugestoes.map((p) => {
                                        const disponivel = p.status === "Disponível";
                                        return (
                                            <button
                                                key={p.id_equipamento}
                                                type="button"
                                                onClick={() => handleSelecionar(p)}
                                                disabled={!disponivel}
                                                className={`w-full px-3.5 py-2.5 text-left transition-all flex items-center justify-between text-xs ${disponivel
                                                        ? "hover:bg-purple-50 cursor-pointer text-slate-900 font-bold"
                                                        : "opacity-40 bg-slate-50 cursor-not-allowed text-slate-400"
                                                    }`}
                                            >
                                                <span>{p.nome}</span>
                                                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${disponivel ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
                                                    }`}>
                                                    {disponivel ? "Disponível" : "Alugado/Indisp."}
                                                </span>
                                            </button>
                                        );
                                    })
                                ) : (
                                    <div className="p-3 text-xs text-slate-500 text-center font-medium">
                                        Nenhum equipamento encontrado
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <div className="flex flex-col gap-1">
                            <label className="text-[11px] font-bold text-slate-700">Quantidade</label>
                            <input
                                type="number"
                                min="1"
                                max={equipSelecionado?.quantidade || 999}
                                value={qtdEquip}
                                onChange={(e) => setQtdEquip(e.target.value)}
                                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-slate-800 font-bold text-xs outline-none focus:border-purple-600 shadow-sm"
                                required
                            />
                        </div>

                        <div className="flex flex-col gap-1">
                            <label className="text-[11px] font-bold text-slate-700">Valor Unitário</label>
                            <input
                                type="number"
                                step="0.01"
                                value={valorUnit}
                                onChange={(e) => setValorUnit(Number(e.target.value) || 0)}
                                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-slate-800 font-bold text-xs outline-none focus:border-purple-600 shadow-sm"
                                required
                            />
                        </div>

                        <div className="flex flex-col gap-1">
                            <label className="text-[11px] font-bold text-slate-700">Valor Total</label>
                            <input
                                type="text"
                                disabled
                                value={`R$ ${valorTotalItem.toFixed(2).replace(".", ",")}`}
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
                                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-slate-800 font-bold text-xs outline-none focus:border-purple-600 shadow-sm"
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-end gap-3 mt-4 border-t border-slate-100 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2.5 bg-white border border-slate-300 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50 transition-all shadow-sm cursor-pointer min-w-28"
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
    );
}