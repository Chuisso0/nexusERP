import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Box, ArrowLeft, Loader2 } from "lucide-react";
import api from "../../../services/api";

export default function Cadastro() {
    const navigate = useNavigate();

    const [produto, setProduto] = useState({
        nome: "",
        valorUnitario: "",
        quantidade: "",
        itensIndividuais: false,
        descricao: ""
    });

    const [carregando, setCarregando] = useState(false);

    // Estados para o autocomplete
    const [sugestoes, setSugestoes] = useState([]);
    const [buscandoSugestoes, setBuscandoSugestoes] = useState(false);
    const [dropdownAberto, setDropdownAberto] = useState(false);

    const wrapperRef = useRef(null);
    const itemFoiClicado = useRef(false);

    // Fecha o dropdown ao clicar fora
    useEffect(() => {
        function handleClickFora(e) {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
                setDropdownAberto(false);
            }
        }
        document.addEventListener("mousedown", handleClickFora);
        return () => document.removeEventListener("mousedown", handleClickFora);
    }, []);

    // Busca com debounce de 300ms
    useEffect(() => {
        // Se a mudança no input foi causada pelo clique na sugestão, não busca novamente
        if (itemFoiClicado.current) {
            itemFoiClicado.current = false;
            return;
        }

        if (!produto.nome || produto.nome.trim().length < 2) {
            setSugestoes([]);
            setDropdownAberto(false);
            setBuscandoSugestoes(false);
            return;
        }

        setBuscandoSugestoes(true);
        const timer = setTimeout(async () => {
            try {
                // Passa os parâmetros de query via objeto seguro do Axios
                const res = await api.get("/equipamentos/", {
                    params: {
                        busca: produto.nome.trim(),
                        apenas_modelos: true
                    }
                });
                setSugestoes(res.data);
                setDropdownAberto(true);
            } catch (err) {
                console.error("Erro ao buscar sugestões:", err);
                setSugestoes([]);
            } finally {
                setBuscandoSugestoes(false);
            }
        }, 300);

        return () => clearTimeout(timer);
    }, [produto.nome]);

    const handleSelecionarSugestao = (item) => {
        itemFoiClicado.current = true;
        setProduto((prev) => ({
            ...prev,
            nome: item.nome,
            valorUnitario: item.valor ? String(item.valor) : prev.valorUnitario,
            descricao: item.descricao || prev.descricao
        }));
        setDropdownAberto(false);
    };

    const handleSalvar = async (e) => {
        e.preventDefault();
        setCarregando(true);

        const payload = {
            nome: produto.nome,
            valor: parseFloat(produto.valorUnitario),
            quantidade: parseInt(produto.quantidade, 10),
            id_filial: 1,
            descricao: produto.descricao || null,
            criar_como_individual: produto.itensIndividuais
        };

        try {
            await api.post("/equipamentos/", payload);
            alert("Equipamento cadastrado com sucesso no banco de dados!");

            setProduto({
                nome: "",
                valorUnitario: "",
                quantidade: "",
                itensIndividuais: false,
                descricao: ""
            });
            setDropdownAberto(false);

        } catch (erro) {
            console.error("Erro na requisição:", erro);
            const detalhe = erro.response?.data?.detail || "Erro ao conectar com o servidor.";
            alert(`Falha ao cadastrar: ${detalhe}`);
        } finally {
            setCarregando(false);
        }
    };

    return (
        <div className="ml-5 p-2 animate-fade-in text-slate-900">

            <div id="header" className="flex items-center gap-4 mb-8">
                <Link
                    to="/"
                    className="p-2 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-purple-600 hover:border-purple-200 transition-all shadow-sm md:flex hidden"
                >
                    <ArrowLeft size={20} />
                </Link>
                <div>
                    <h1 className="text-black text-3xl font-bold tracking-tight">Cadastrar Produto</h1>
                    <p className="text-gray-500 text-sm font-semibold tracking-wider uppercase mt-1">
                        Novo Equipamento para Locação
                    </p>
                </div>
            </div>

            <div className="flex items-start justify-center w-full pb-12">
                <div className="bg-white w-full max-w-4xl p-8 md:p-10 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col gap-6">

                    <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
                        <div className="w-14 h-14 bg-purple-600 text-white rounded-full flex items-center justify-center shrink-0 shadow-md shadow-purple-200">
                            <Box size={26} strokeWidth={2.5} />
                        </div>
                        <div>
                            <h2 className="text-black text-xl font-bold tracking-tight">Dados do Produto</h2>
                            <p className="text-xs text-slate-400">Preencha os campos obrigatórios para o inventário</p>
                        </div>
                    </div>

                    <form onSubmit={handleSalvar} className="flex flex-col gap-6">

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">

                            {/* Nome do Produto com Autocomplete */}
                            <div ref={wrapperRef} className="md:col-span-2 flex flex-col gap-2 relative">
                                <label className="text-slate-700 text-sm font-bold ml-0.5">Nome do Produto:</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="Ex: Betoneira 400L"
                                        className="w-full px-3.5 py-2.5 bg-slate-50/50 border border-slate-300 rounded-xl outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 focus:bg-white text-slate-800 text-sm font-medium transition-all shadow-sm placeholder:text-slate-400 pr-10"
                                        value={produto.nome}
                                        onChange={(e) => setProduto({ ...produto, nome: e.target.value })}
                                        onFocus={() => {
                                            if (sugestoes.length > 0) setDropdownAberto(true);
                                        }}
                                        required
                                        autoComplete="off"
                                    />
                                    {buscandoSugestoes && (
                                        <div className="absolute right-3 top-3 text-purple-600">
                                            <Loader2 size={18} className="animate-spin" />
                                        </div>
                                    )}
                                </div>

                                {dropdownAberto && (
                                    <div className="absolute top-[100%] left-0 w-full mt-1 bg-white border border-slate-200 rounded-xl shadow-xl z-50 overflow-hidden divide-y divide-slate-100 max-h-60 overflow-y-auto">
                                        {sugestoes.length === 0 ? (
                                            <div className="p-3 text-xs text-slate-400 text-center">
                                                Nenhum produto similar encontrado no banco.
                                            </div>
                                        ) : (
                                            sugestoes.map((item, index) => (
                                                <div
                                                    key={index}
                                                    onClick={() => handleSelecionarSugestao(item)}
                                                    className="p-3 flex items-center justify-between hover:bg-purple-50/60 cursor-pointer transition-colors"
                                                >
                                                    <div className="flex flex-col text-left">
                                                        <span className="text-sm font-semibold text-slate-800">
                                                            {item.nome}
                                                        </span>
                                                        <span className="text-xs text-slate-500">
                                                            Valor sugerido: R$ {item.valor}
                                                        </span>
                                                    </div>
                                                    <span className="text-xs px-2 py-0.5 rounded-md font-medium bg-slate-100 text-slate-600 border border-slate-200">
                                                        Modelo Existente
                                                    </span>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* Valor Unitário */}
                            <div className="flex flex-col gap-2">
                                <label className="text-slate-700 text-sm font-bold ml-0.5">Valor Unitário:</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    placeholder="0,00"
                                    className="w-full px-3.5 py-2.5 bg-slate-50/50 border border-slate-300 rounded-xl outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 focus:bg-white text-slate-800 text-sm font-medium transition-all shadow-sm placeholder:text-slate-400"
                                    value={produto.valorUnitario}
                                    onChange={(e) => setProduto({ ...produto, valorUnitario: e.target.value })}
                                    required
                                />
                            </div>

                            {/* Quantidade */}
                            <div className="flex flex-col gap-2">
                                <label className="text-slate-700 text-sm font-bold ml-0.5">Quantidade:</label>
                                <input
                                    type="number"
                                    min="1"
                                    placeholder="0"
                                    className="w-full px-3.5 py-2.5 bg-slate-50/50 border border-slate-300 rounded-xl outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 focus:bg-white text-slate-800 text-sm font-medium transition-all shadow-sm placeholder:text-slate-400"
                                    value={produto.quantidade}
                                    onChange={(e) => setProduto({ ...produto, quantidade: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        {/* Checkbox */}
                        <div className="flex items-center gap-2.5 py-1">
                            <input
                                type="checkbox"
                                id="itensIndividuais"
                                className="w-4 h-4 rounded border-slate-300 text-purple-600 focus:ring-purple-500/40 accent-purple-600 cursor-pointer transition-all"
                                checked={produto.itensIndividuais}
                                onChange={(e) => setProduto({ ...produto, itensIndividuais: e.target.checked })}
                            />
                            <label
                                htmlFor="itensIndividuais"
                                className="text-slate-800 text-sm font-bold cursor-pointer select-none hover:text-slate-900 transition-colors"
                            >
                                Criar como Itens Individuais
                            </label>

                            <div className="relative flex items-center group">
                                <button
                                    type="button"
                                    className="text-slate-400 hover:text-purple-600 focus:outline-none transition-colors"
                                    title="Mais informações"
                                >
                                    <span className="w-4 h-4 rounded-full border border-slate-400 group-hover:border-purple-600 flex items-center justify-center text-[10px] font-bold text-slate-500 group-hover:text-purple-600">
                                        i
                                    </span>
                                </button>

                                <div className="absolute left-6 bottom-[-8px] hidden group-hover:flex flex-col w-72 p-3 bg-slate-900 text-white text-xs rounded-xl shadow-xl z-50 pointer-events-none animate-fade-in border border-slate-700">
                                    <span className="font-bold text-purple-300 mb-1">Para que serve?</span>
                                    <p className="text-slate-300 leading-relaxed">
                                        <strong className="text-white">Marcado:</strong> Desmembra a quantidade em cadastros únicos (ex: <em>Betoneira #01, #02</em>) para controle individual de manutenção e patrimônio.
                                    </p>
                                    <p className="text-slate-300 leading-relaxed mt-1.5">
                                        <strong className="text-white">Desmarcado:</strong> Controla como saldo de estoque geral (ideal para andaimes, escoras, peças).
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Descrição */}
                        <div className="flex flex-col gap-2">
                            <label className="text-slate-700 text-sm font-bold ml-0.5">Descrição:</label>
                            <textarea
                                rows="5"
                                placeholder="Insira detalhes sobre o equipamento, especificações técnicas ou observações..."
                                className="w-full px-4 py-3 bg-slate-50/50 border border-slate-300 rounded-xl outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 focus:bg-white text-slate-800 text-sm font-medium transition-all shadow-sm resize-none placeholder:text-slate-400"
                                value={produto.descricao}
                                onChange={(e) => setProduto({ ...produto, descricao: e.target.value })}
                            ></textarea>
                        </div>

                        <div className="border-t border-slate-100 my-1"></div>

                        {/* Botões */}
                        <div className="flex items-center justify-end gap-3.5">
                            <Link
                                to="/"
                                className="px-6 py-2.5 bg-white border border-slate-300 text-slate-700 font-bold text-sm rounded-xl hover:bg-slate-50 hover:text-black hover:border-slate-400 transition-all shadow-sm text-center min-w-[120px]"
                            >
                                Cancelar
                            </Link>

                            <button
                                type="submit"
                                disabled={carregando}
                                className="px-6 py-2.5 bg-purple-600 text-white font-bold text-sm rounded-xl hover:bg-purple-700 active:bg-purple-800 shadow-md shadow-purple-900/10 active:scale-[0.99] transition-all cursor-pointer min-w-[180px] flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {carregando ? (
                                    <>
                                        <Loader2 size={18} className="animate-spin" />
                                        Salvando...
                                    </>
                                ) : (
                                    "Cadastrar Produto"
                                )}
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}