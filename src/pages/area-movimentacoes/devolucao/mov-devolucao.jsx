import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Search, Info, ArrowLeft, FileText, Wrench, Check, Loader2 } from "lucide-react";
import api from "../../../services/api";

export default function Devolucao() {
    const [termoBusca, setTermoBusca] = useState("");
    const [sugestoes, setSugestoes] = useState([]);
    const [buscandoSugestoes, setBuscandoSugestoes] = useState(false);
    const [dropdownAberto, setDropdownAberto] = useState(false);
    const itemClicado = useRef(false);

    const [buscando, setBuscando] = useState(false);
    const [confirmando, setConfirmando] = useState(false);
    const [contratoLocalizado, setContratoLocalizado] = useState(null);
    const [equipamentos, setEquipamentos] = useState([]);
    const [observacoes, setObservacoes] = useState("");

    const formatarData = (dataIso) => {
        if (!dataIso) return "";
        const [ano, mes, dia] = dataIso.split("-");
        return `${dia}/${mes}/${ano}`;
    };

    // Busca sugestões conforme digitação
    useEffect(() => {
        if (itemClicado.current) {
            itemClicado.current = false;
            return;
        }

        if (termoBusca.trim().length < 2) {
            setSugestoes([]);
            setDropdownAberto(false);
            return;
        }

        setBuscandoSugestoes(true);
        const timer = setTimeout(async () => {
            try {
                const res = await api.get(`/locacoes/sugestoes/?termo=${encodeURIComponent(termoBusca.trim())}`);
                setSugestoes(Array.isArray(res.data) ? res.data : []);
                setDropdownAberto(true);
            } catch (err) {
                console.error("Erro ao carregar sugestões:", err);
            } finally {
                setBuscandoSugestoes(false);
            }
        }, 300);

        return () => clearTimeout(timer);
    }, [termoBusca]);

    // Carrega dados completos do contrato
    const carregarContratoCompleto = async (identificador) => {
        try {
            setBuscando(true);
            setDropdownAberto(false);
            const res = await api.get(`/locacoes/detalhes/${encodeURIComponent(String(identificador).trim())}`);

            const hoje = new Date().toISOString().split("T")[0];
            const vencido = res.data.contrato.data_vencimento < hoje;

            setContratoLocalizado({
                id_locacao: res.data.contrato.id_locacao,
                id: `LOC-${String(res.data.contrato.id_locacao).padStart(6, "0")}`,
                cliente: res.data.contrato.cliente,
                cpfCnpj: res.data.contrato.cpf_cnpj,
                dataLocacao: formatarData(res.data.contrato.data_locacao),
                dataLimite: formatarData(res.data.contrato.data_vencimento),
                badgeVencido: vencido ? "Vencido" : "No Prazo",
                status: res.data.contrato.status
            });

            setEquipamentos(res.data.equipamentos);
        } catch (err) {
            alert(err.response?.data?.detail || "Contrato não encontrado.");
        } finally {
            setBuscando(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (!termoBusca.trim()) return;
        carregarContratoCompleto(termoBusca);
    };

    const handleSelecionarSugestao = (item) => {
        itemClicado.current = true;
        setTermoBusca(item.codigo);
        carregarContratoCompleto(item.id_locacao);
    };

    const handleQtdChange = (id, valor) => {
        setEquipamentos((prev) =>
            prev.map((item) => (item.id === id ? { ...item, qtdAtualDevolver: Number(valor) } : item))
        );
    };

    const handleEstadoChange = (id, estado) => {
        setEquipamentos((prev) =>
            prev.map((item) => (item.id === id ? { ...item, estadoItem: estado } : item))
        );
    };

    const handleConfirmar = async () => {
        try {
            setConfirmando(true);
            const payload = {
                id_locacao: contratoLocalizado.id_locacao,
                observacoes: observacoes || null,
                itens: equipamentos.map((eq) => ({
                    id_equipamento: eq.id_equipamento,
                    quantidade_devolvida: eq.qtdAtualDevolver,
                    estado: eq.estadoItem
                }))
            };

            const res = await api.post("/locacoes/confirmar-devolucao", payload);
            alert(res.data.mensagem || "Devolução registrada com sucesso!");
            setContratoLocalizado(null);
            setTermoBusca("");
            setEquipamentos([]);
            setObservacoes("");
        } catch (err) {
            alert("Falha ao registrar devolução: " + (err.response?.data?.detail || err.message));
        } finally {
            setConfirmando(false);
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
                    <h1 className="text-black text-3xl font-bold tracking-tight">Devolução de Equipamentos</h1>
                    <p className="text-gray-500 text-xs font-semibold tracking-wider uppercase mt-1">
                        GERENCIE A ENTRADA DE PATRIMÔNIO NO ESTOQUE
                    </p>
                </div>
            </div>

            {/* 2. Área Principal */}
            {!contratoLocalizado ? (
                /* TELA 1: Card de Busca */
                <div className="flex items-start justify-center w-full pb-12">
                    <div className="bg-white w-full max-w-4xl p-8 md:p-10 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col items-center text-center animate-fade-in">
                        <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mb-5 shadow-inner">
                            {buscando ? <Loader2 size={28} className="animate-spin" /> : <Search size={28} strokeWidth={2.2} />}
                        </div>
                        <h2 className="text-black font-bold text-lg mb-1">
                            Localize o contrato para iniciar a devolução
                        </h2>
                        <p className="text-slate-400 text-xs font-medium mb-6">
                            Digite o ID do Contrato (ex: LOC-000001), CPF ou Nome do cliente
                        </p>

                        <div className="w-full max-w-xl relative text-left">
                            <form onSubmit={handleSearch}>
                                <div className="relative flex items-center">
                                    <Search size={18} className="absolute left-3.5 text-slate-400 pointer-events-none" />
                                    <input
                                        type="text"
                                        value={termoBusca}
                                        onChange={(e) => setTermoBusca(e.target.value)}
                                        onFocus={() => sugestoes.length > 0 && setDropdownAberto(true)}
                                        placeholder="Digite o ID do Contrato, CPF ou Nome do cliente"
                                        className="w-full pl-10 pr-10 py-2.5 bg-white border border-purple-300 rounded-xl text-xs text-slate-700 placeholder:text-slate-400 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/10 transition-all shadow-sm"
                                    />
                                    {buscandoSugestoes && (
                                        <div className="absolute right-3 text-purple-600">
                                            <Loader2 size={16} className="animate-spin" />
                                        </div>
                                    )}
                                </div>
                            </form>

                            {/* Menu de Sugestões */}
                            {dropdownAberto && sugestoes.length > 0 && (
                                <div className="absolute left-0 top-full mt-1.5 w-full bg-white rounded-xl shadow-xl border border-slate-200 z-50 overflow-hidden divide-y divide-slate-100 max-h-60 overflow-y-auto">
                                    {sugestoes.map((item) => (
                                        <button
                                            key={item.id_locacao}
                                            type="button"
                                            onClick={() => handleSelecionarSugestao(item)}
                                            className="w-full px-4 py-2.5 hover:bg-purple-50 transition-all cursor-pointer flex items-center justify-between text-left"
                                        >
                                            <div className="flex flex-col">
                                                <div className="flex items-center gap-2">
                                                    <span className="font-bold text-xs text-purple-700">{item.codigo}</span>
                                                    <span className="text-xs font-semibold text-slate-800">{item.cliente}</span>
                                                </div>
                                                <span className="text-[10px] text-slate-400">CPF/CNPJ: {item.cpf_cnpj}</span>
                                            </div>
                                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                                                {item.status}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="flex items-center gap-1.5 mt-4 text-[11px] text-slate-400 font-medium">
                            <Info size={14} className="text-purple-500 shrink-0" />
                            <span>
                                Dica: Você também pode acessar esta tela pelo botão <strong className="text-slate-600">"Ir para Devolução"</strong> na página de Contratos.
                            </span>
                        </div>
                    </div>
                </div>
            ) : (
                /* TELA 2: Ficha de Conferência */
                <div className="flex flex-col gap-6 max-w-6xl mx-auto pb-12 animate-fade-in">
                    {/* Card Superior */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                        <div className="flex items-center gap-3 md:col-span-1">
                            <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center shrink-0">
                                <FileText size={20} />
                            </div>
                            <div>
                                <span className="text-[10px] text-slate-400 font-bold uppercase block">Contrato</span>
                                <span className="text-sm font-bold text-black">{contratoLocalizado.id}</span>
                            </div>
                        </div>

                        <div className="md:col-span-1">
                            <span className="text-[10px] text-slate-400 font-bold uppercase block">Cliente</span>
                            <span className="text-sm font-bold text-slate-800 block">{contratoLocalizado.cliente}</span>
                            <span className="text-[10px] text-slate-400 font-medium block">CPF/CNPJ: {contratoLocalizado.cpfCnpj}</span>
                        </div>

                        <div className="md:col-span-1">
                            <span className="text-[10px] text-slate-400 font-bold uppercase block">Data Locação</span>
                            <span className="text-sm font-bold text-slate-800">{contratoLocalizado.dataLocacao}</span>
                        </div>

                        <div className="md:col-span-1">
                            <span className="text-[10px] text-slate-400 font-bold uppercase block">Data Limite</span>
                            <span className="text-sm font-bold text-slate-800 block">{contratoLocalizado.dataLimite}</span>
                            <span className={`text-[10px] font-bold block ${contratoLocalizado.badgeVencido === "Vencido" ? "text-rose-600" : "text-emerald-600"}`}>
                                {contratoLocalizado.badgeVencido}
                            </span>
                        </div>

                        <div className="md:col-span-1 flex flex-col items-start md:items-end">
                            <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Status do Contrato</span>
                            <span className="px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 font-bold text-xs">
                                {contratoLocalizado.status}
                            </span>
                        </div>
                    </div>

                    {/* Tabela de Equipamentos */}
                    <div className="flex items-center gap-2">
                        <div className="w-7 h-7 bg-purple-600 text-white rounded-lg flex items-center justify-center shadow-sm">
                            <Wrench size={16} />
                        </div>
                        <h2 className="text-base font-bold text-slate-900">Conferência dos Equipamentos</h2>
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase bg-slate-50/50">
                                        <th className="p-4 pl-6">Equipamento</th>
                                        <th className="p-4 text-center">Qtd. Alugada</th>
                                        <th className="p-4 text-center">Qtd. Já Devolvida</th>
                                        <th className="p-4 text-center">Qtd. Atual a Devolver</th>
                                        <th className="p-4 text-center">Estado do Item</th>
                                        <th className="p-4 text-center pr-6">Situação</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 text-xs">
                                    {equipamentos.map((item) => {
                                        const qtdPendente = item.qtdAlugada - item.qtdJaDevolvida;
                                        const qtdInserida = item.qtdAtualDevolver;

                                        let statusText = "Pendente";
                                        let bordaCor = "border-l-rose-500";
                                        let badgeEstilo = "bg-rose-50 border-rose-200 text-rose-700";
                                        let subtexto = `Falta devolver ${qtdPendente}`;
                                        let subtextoCor = "text-rose-500";

                                        if (item.qtdJaDevolvida === item.qtdAlugada) {
                                            statusText = "Já Devolvido";
                                            bordaCor = "border-l-slate-300";
                                            badgeEstilo = "bg-slate-100 border-slate-200 text-slate-500";
                                            subtexto = "";
                                        } else if (qtdInserida === qtdPendente && qtdInserida > 0) {
                                            statusText = "Devolução Completa";
                                            bordaCor = "border-l-emerald-500";
                                            badgeEstilo = "bg-emerald-50 border-emerald-200 text-emerald-700";
                                            subtexto = "";
                                        } else if (qtdInserida > 0 && qtdInserida < qtdPendente) {
                                            statusText = "Devolução Parcial";
                                            bordaCor = "border-l-amber-500";
                                            badgeEstilo = "bg-amber-50 border-amber-200 text-amber-700";
                                            subtexto = `Restará ${qtdPendente - qtdInserida}`;
                                            subtextoCor = "text-amber-600";
                                        }

                                        return (
                                            <tr key={item.id} className={`border-l-4 ${bordaCor} bg-white hover:bg-slate-50/70 transition-all h-16`}>
                                                <td className="p-4 pl-6">
                                                    <div className="flex flex-col">
                                                        <span className="font-bold text-slate-900">{item.nome}</span>
                                                        <span className="text-[10px] text-slate-400 font-medium">ID: {item.id}</span>
                                                    </div>
                                                </td>

                                                <td className="p-4 text-center font-bold text-slate-800">{item.qtdAlugada}</td>
                                                <td className="p-4 text-center font-bold text-slate-800">{item.qtdJaDevolvida}</td>

                                                <td className="p-4 text-center">
                                                    <input
                                                        type="number"
                                                        min="0"
                                                        max={qtdPendente}
                                                        value={item.qtdAtualDevolver}
                                                        onChange={(e) => handleQtdChange(item.id, e.target.value)}
                                                        disabled={item.qtdJaDevolvida === item.qtdAlugada}
                                                        className="w-16 px-2 py-1 bg-white border border-slate-200 rounded-lg text-center font-bold text-slate-800 outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-500 disabled:bg-slate-100 disabled:text-slate-400 shadow-sm"
                                                    />
                                                </td>

                                                <td className="p-4 text-center">
                                                    <select
                                                        value={item.estadoItem}
                                                        onChange={(e) => handleEstadoChange(item.id, e.target.value)}
                                                        disabled={item.qtdJaDevolvida === item.qtdAlugada}
                                                        className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 outline-none focus:border-purple-600 cursor-pointer disabled:bg-slate-100 disabled:text-slate-400 shadow-sm"
                                                    >
                                                        <option value="Normal">🟢 Normal</option>
                                                        <option value="Avaria Leve">🟡 Avaria Leve</option>
                                                        <option value="Danificado">🔴 Danificado</option>
                                                    </select>
                                                </td>

                                                <td className="p-4 pr-6 text-center w-40 min-w-40">
                                                    <div className="flex flex-col items-center justify-center h-10">
                                                        <span className={`w-32 py-1 rounded-full border font-bold text-[10px] text-center transition-all shadow-2xs ${badgeEstilo}`}>
                                                            {statusText}
                                                        </span>
                                                        <div className="h-3 flex items-center justify-center mt-0.5">
                                                            {subtexto && (
                                                                <span className={`text-[9px] font-bold ${subtextoCor}`}>
                                                                    {subtexto}
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Observações e Finalização */}
                    <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row gap-6 items-end justify-between">
                        <div className="flex flex-col gap-1.5 w-full md:w-2/3">
                            <label className="text-xs font-bold text-black">Observações da Devolução (opcional)</label>
                            <textarea
                                rows="3"
                                value={observacoes}
                                onChange={(e) => setObservacoes(e.target.value)}
                                placeholder="Adicione informações sobre avarias, acessórios faltantes, observações gerais..."
                                className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/10 transition-all shadow-sm placeholder:text-slate-300 resize-none"
                            ></textarea>
                        </div>

                        <div className="flex items-center gap-4 w-full md:w-auto justify-end">
                            <button
                                type="button"
                                onClick={() => setContratoLocalizado(null)}
                                className="px-8 py-2.5 bg-white border border-slate-400 text-slate-700 font-bold text-sm rounded-xl hover:bg-slate-50 transition-all cursor-pointer min-w-32"
                            >
                                Cancelar
                            </button>

                            <button
                                type="button"
                                disabled={confirmando}
                                onClick={handleConfirmar}
                                className="px-8 py-2.5 bg-purple-600 text-white font-bold text-sm rounded-xl hover:bg-purple-700 shadow-md shadow-purple-900/20 active:translate-y-px transition-all cursor-pointer flex items-center justify-center gap-2 min-w-44 disabled:opacity-60"
                            >
                                {confirmando ? (
                                    <>
                                        <Loader2 size={18} className="animate-spin" />
                                        Processando...
                                    </>
                                ) : (
                                    <>
                                        <Check size={18} strokeWidth={2.5} />
                                        Confirmar Devolução
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}