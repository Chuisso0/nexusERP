import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
    FileText,
    Box,
    Trash2,
    PlusCircle,
    Loader2
} from "lucide-react";
import api from "../../services/api";
import ModalAdicionarEquipamento from "./ModalAdicionarEquipamento";
import LocacaoSucesso from "./LocacaoSucesso";

export default function NovaLocacao() {
    const [etapa, setEtapa] = useState(1);

    // Cliente
    const [buscaCliente, setBuscaCliente] = useState("");
    const [clienteSelecionado, setClienteSelecionado] = useState(null);
    const [dropdownClienteAberto, setDropdownClienteAberto] = useState(false);
    const [sugestoesClientes, setSugestoesClientes] = useState([]);
    const [buscandoCliente, setBuscandoCliente] = useState(false);
    const clienteClicado = useRef(false);

    // Dados do contrato
    const [dataLocacao, setDataLocacao] = useState(new Date().toISOString().split("T")[0]);
    const [periodo, setPeriodo] = useState("1 Mês");
    const [meioPagamento, setMeioPagamento] = useState("Pix");
    const [bairroEntrega, setBairroEntrega] = useState("");
    const [responsavelRetirada, setResponsavelRetirada] = useState("");
    const [observacao, setObservacao] = useState("");
    const [valorFrete, setValorFrete] = useState("");

    // Equipamentos adicionados
    const [equipamentos, setEquipamentos] = useState([]);
    const [modalEquipAberto, setModalEquipAberto] = useState(false);

    // Finalização
    const [carregando, setCarregando] = useState(false);
    const [contratoFinal, setContratoFinal] = useState(null);

    // Busca de clientes no banco
    useEffect(() => {
        if (clienteClicado.current) {
            clienteClicado.current = false;
            return;
        }

        if (buscaCliente.trim().length < 2) {
            setSugestoesClientes([]);
            setDropdownClienteAberto(false);
            return;
        }

        setBuscandoCliente(true);
        const timer = setTimeout(async () => {
            try {
                const res = await api.get("/clientes/");
                const termo = buscaCliente.toLowerCase();
                const filtrados = res.data.filter(
                    (c) =>
                        c.nome_razao_social?.toLowerCase().includes(termo) ||
                        c.cpf_cnpj?.includes(termo)
                );
                setSugestoesClientes(filtrados);
                setDropdownClienteAberto(true);
            } catch (err) {
                console.error("Erro ao buscar clientes:", err);
            } finally {
                setBuscandoCliente(false);
            }
        }, 300);

        return () => clearTimeout(timer);
    }, [buscaCliente]);

    const handleSelecionarCliente = (c) => {
        clienteClicado.current = true;
        setClienteSelecionado(c);
        setBuscaCliente(c.nome_razao_social);
        setBairroEntrega(c.bairro || "");
        setDropdownClienteAberto(false);
    };

    const handleAdicionarItem = (item) => {
        setEquipamentos((prev) => [...prev, { ...item, id: Date.now() }]);
    };

    const handleRemoverItem = (id) => {
        setEquipamentos((prev) => prev.filter((item) => item.id !== id));
    };

    const totalEquipamentos = equipamentos.reduce((acc, item) => acc + item.valor, 0);
    const totalGeral = totalEquipamentos + (Number(valorFrete.replace(",", ".")) || 0);

    const calcularDataVencimento = (dataIni, per) => {
        const d = new Date(dataIni);
        if (per === "1 Dia") d.setDate(d.getDate() + 1);
        else if (per === "1 Semana") d.setDate(d.getDate() + 7);
        else d.setMonth(d.getMonth() + 1);
        return d.toISOString().split("T")[0];
    };

    const handleGerarContrato = async () => {
        if (!clienteSelecionado) {
            alert("Por favor, selecione um cliente cadastrado.");
            return;
        }
        if (equipamentos.length === 0) {
            alert("Adicione pelo menos um equipamento ao contrato.");
            return;
        }

        setCarregando(true);
        const dataDevolucao = calcularDataVencimento(dataLocacao, periodo);

        const payload = {
            id_cliente: clienteSelecionado.id_cliente,
            id_filial: 1,
            data_locacao: dataLocacao,
            data_vencimento: dataDevolucao,
            valor_frete: Number(valorFrete.replace(",", ".")) || 0.0,
            bairro_entrega: bairroEntrega || null,
            endereco_entrega: null,
            meio_pagamento: meioPagamento,
            itens: equipamentos.map((eq) => ({
                id_equipamentos: eq.id_equipamento,
                valor_aplicado: eq.valor_unitario,
                quantidade: eq.unidades
            }))
        };
        try {
            const res = await api.post("/locacoes/", payload);

            setContratoFinal({
                id: res.data.id_locacao || res.data.id || 1,
                cliente: clienteSelecionado.nome_razao_social,
                valorTotal: totalGeral,
                vencimento: dataDevolucao
            });

            setEtapa(2);
        } catch (erro) {
            console.error("Erro ao salvar locação:", erro);
            const detalhe = erro.response?.data?.detail || "Falha na comunicação com o servidor.";
            alert(`Erro ao gerar contrato: ${detalhe}`);
        } finally {
            setCarregando(false);
        }
    };

    const handleReset = () => {
        setEtapa(1);
        setClienteSelecionado(null);
        setBuscaCliente("");
        setEquipamentos([]);
        setValorFrete("");
        setObservacao("");
        setResponsavelRetirada("");
        setBairroEntrega("");
    };

    return (
        <div className="w-full max-w-full p-4 lg:p-6 animate-fade-in text-slate-800">
            <div id="header" className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-slate-900 text-2xl lg:text-3xl font-bold tracking-tight">
                        Gerar Contrato de Locação
                    </h1>
                    <p className="text-slate-400 text-xs font-bold tracking-wider uppercase mt-0.5">
                        GERAR NOVO CONTRATO DE LOCAÇÃO NO SISTEMA
                    </p>
                </div>
            </div>

            {etapa === 1 && (
                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 lg:p-8 flex flex-col gap-6 relative">
                    <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 bg-purple-600 text-white rounded-2xl flex items-center justify-center shadow-sm shadow-purple-200 shrink-0">
                            <FileText size={22} strokeWidth={2.2} />
                        </div>
                        <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                            Geração de Contrato de Locação
                        </h2>
                    </div>

                    {/* Identificação do Cliente */}
                    <div className="flex flex-col gap-2">
                        <span className="text-xs font-bold text-slate-700">Identificação do Cliente:</span>
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                            <div className="sm:col-span-6 relative">
                                <label className="text-[11px] font-bold text-slate-600">Nome/Razão Social:</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={buscaCliente}
                                        onChange={(e) => {
                                            setBuscaCliente(e.target.value);
                                            if (clienteSelecionado && e.target.value !== clienteSelecionado.nome_razao_social) {
                                                setClienteSelecionado(null);
                                            }
                                        }}
                                        onFocus={() => sugestoesClientes.length > 0 && setDropdownClienteAberto(true)}
                                        placeholder="Digite para buscar..."
                                        className={`w-full mt-1 px-3 py-2 border rounded-xl text-xs font-bold outline-none transition-all pr-8 ${clienteSelecionado
                                            ? "bg-slate-100 border-slate-200 text-slate-800"
                                            : "bg-white border-slate-200 focus:border-purple-600 shadow-sm"
                                            }`}
                                    />
                                    {buscandoCliente && (
                                        <div className="absolute right-2.5 top-3.5 text-purple-600">
                                            <Loader2 size={16} className="animate-spin" />
                                        </div>
                                    )}
                                </div>

                                {dropdownClienteAberto && buscaCliente && !clienteSelecionado && (
                                    <div className="absolute left-0 top-full mt-1 w-full bg-white rounded-xl shadow-xl border border-slate-200 z-50 overflow-hidden divide-y divide-slate-100 max-h-56 overflow-y-auto">
                                        {sugestoesClientes.length > 0 ? (
                                            sugestoesClientes.map((c) => (
                                                <button
                                                    key={c.id_cliente}
                                                    type="button"
                                                    onClick={() => handleSelecionarCliente(c)}
                                                    className="w-full px-3.5 py-2.5 text-left hover:bg-purple-50 transition-all cursor-pointer flex flex-col"
                                                >
                                                    <span className="text-xs font-bold text-slate-900">{c.nome_razao_social}</span>
                                                    <span className="text-[10px] text-slate-500 font-medium">CPF/CNPJ: {c.cpf_cnpj}</span>
                                                </button>
                                            ))
                                        ) : (
                                            <div className="p-3 text-xs text-slate-500 text-center font-medium">
                                                Nenhum cliente encontrado
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>

                            <div className="sm:col-span-2">
                                <label className="text-[11px] font-bold text-slate-600">CPF / CNPJ:</label>
                                <input
                                    type="text"
                                    disabled
                                    value={clienteSelecionado ? clienteSelecionado.cpf_cnpj : ""}
                                    className="w-full mt-1 px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-slate-600 font-bold text-xs outline-none cursor-not-allowed"
                                />
                            </div>

                            <div className="sm:col-span-1">
                                <label className="text-[11px] font-bold text-slate-600">Estado:</label>
                                <input
                                    type="text"
                                    disabled
                                    value={clienteSelecionado ? clienteSelecionado.estado || "" : ""}
                                    className="w-full mt-1 px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-slate-600 font-bold text-xs outline-none cursor-not-allowed text-center"
                                />
                            </div>

                            <div className="sm:col-span-3">
                                <label className="text-[11px] font-bold text-slate-600">Bairro:</label>
                                <input
                                    type="text"
                                    disabled
                                    value={clienteSelecionado ? clienteSelecionado.bairro || "" : ""}
                                    className="w-full mt-1 px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-slate-600 font-bold text-xs outline-none cursor-not-allowed"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Detalhes da Locação */}
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                        <div>
                            <label className="text-[11px] font-bold text-slate-600">Data da Locação:</label>
                            <input
                                type="date"
                                value={dataLocacao}
                                onChange={(e) => setDataLocacao(e.target.value)}
                                className="w-full mt-1 px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-purple-600 transition-all shadow-sm"
                            />
                        </div>

                        <div>
                            <label className="text-[11px] font-bold text-slate-600">Período da Locação:</label>
                            <select
                                value={periodo}
                                onChange={(e) => setPeriodo(e.target.value)}
                                className="w-full mt-1 px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-purple-600 transition-all shadow-sm cursor-pointer"
                            >
                                <option>1 Dia</option>
                                <option>1 Semana</option>
                                <option>1 Mês</option>
                            </select>
                        </div>

                        <div>
                            <label className="text-[11px] font-bold text-slate-600">Meio de Pagamento:</label>
                            <select
                                value={meioPagamento}
                                onChange={(e) => setMeioPagamento(e.target.value)}
                                className="w-full mt-1 px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-purple-600 transition-all shadow-sm cursor-pointer"
                            >
                                <option>Pix</option>
                                <option>Cartão de Crédito</option>
                                <option>Cartão de Débito</option>
                                <option>Dinheiro</option>
                            </select>
                        </div>

                        <div>
                            <label className="text-[11px] font-bold text-slate-600">Bairro da entrega:</label>
                            <input
                                type="text"
                                value={bairroEntrega}
                                onChange={(e) => setBairroEntrega(e.target.value)}
                                placeholder="Informe o bairro"
                                className="w-full mt-1 px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-purple-600 transition-all shadow-sm"
                            />
                        </div>
                    </div>

                    {/* Detalhes de Retirada e Valores */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                            <label className="text-[11px] font-bold text-slate-600">Responsável pela retirada:</label>
                            <input
                                type="text"
                                value={responsavelRetirada}
                                onChange={(e) => setResponsavelRetirada(e.target.value)}
                                placeholder="Nome do responsável"
                                className="w-full mt-1 px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-purple-600 transition-all shadow-sm"
                            />
                        </div>

                        <div>
                            <label className="text-[11px] font-bold text-slate-600">Observação:</label>
                            <input
                                type="text"
                                value={observacao}
                                onChange={(e) => setObservacao(e.target.value)}
                                placeholder="Instruções ou notas"
                                className="w-full mt-1 px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-purple-600 transition-all shadow-sm"
                            />
                        </div>

                        <div>
                            <label className="text-[11px] font-bold text-slate-600">Valor do Frete:</label>
                            <input
                                type="text"
                                value={valorFrete}
                                onChange={(e) => setValorFrete(e.target.value)}
                                placeholder="R$ 0,00"
                                className="w-full mt-1 px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-purple-600 transition-all shadow-sm"
                            />
                        </div>
                    </div>

                    {/* Tabela de Equipamentos */}
                    <div className="flex flex-col gap-1.5 mt-2">
                        <span className="text-[11px] font-bold text-slate-700">Equipamentos:</span>
                        <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                            <table className="w-full text-left border-collapse text-xs">
                                <thead>
                                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold text-[11px]">
                                        <th className="p-3 pl-4">Equipamento</th>
                                        <th className="p-3 text-center w-24">Unidades</th>
                                        <th className="p-3 text-right pr-4 w-32">Valor</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {equipamentos.length === 0 ? (
                                        <tr>
                                            <td colSpan={3} className="p-8 text-center bg-white">
                                                <div className="flex flex-col items-center justify-center gap-2">
                                                    <div className="text-purple-600">
                                                        <Box size={24} strokeWidth={1.8} />
                                                    </div>
                                                    <span className="text-xs text-slate-400 font-semibold">
                                                        Nenhum equipamento adicionado
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() => setModalEquipAberto(true)}
                                                        className="mt-1 px-4 py-2 border border-purple-600 text-purple-600 hover:bg-purple-50 font-bold text-xs rounded-xl transition-all cursor-pointer"
                                                    >
                                                        + Adicionar Equipamento
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ) : (
                                        <>
                                            {equipamentos.map((item) => (
                                                <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50/50 transition-all">
                                                    <td className="p-3 pl-4 font-bold text-slate-800">{item.nome}</td>
                                                    <td className="p-3 text-center font-bold text-slate-700">{item.unidades}</td>
                                                    <td className="p-3 text-right pr-4 font-bold text-slate-900">
                                                        <div className="flex items-center justify-end gap-2">
                                                            <span>R$ {item.valor.toFixed(2).replace(".", ",")}</span>
                                                            <button
                                                                type="button"
                                                                onClick={() => handleRemoverItem(item.id)}
                                                                className="text-slate-400 hover:text-rose-600 transition-all p-1"
                                                            >
                                                                <Trash2 size={15} />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                            <tr>
                                                <td colSpan={3} className="p-2 pl-4 bg-slate-50/40">
                                                    <button
                                                        type="button"
                                                        onClick={() => setModalEquipAberto(true)}
                                                        className="text-purple-600 hover:text-purple-700 font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer"
                                                    >
                                                        <PlusCircle size={16} />
                                                        <span>Adicionar mais equipamento</span>
                                                    </button>
                                                </td>
                                            </tr>
                                        </>
                                    )}
                                </tbody>
                            </table>

                            {equipamentos.length > 0 && (
                                <div className="p-3 pr-4 bg-slate-50 border-t border-slate-200 flex justify-end items-center gap-2">
                                    <span className="text-xs font-bold text-slate-500 uppercase">Total:</span>
                                    <span className="text-sm font-extrabold text-slate-900">
                                        R$ {totalGeral.toFixed(2).replace(".", ",")}
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center justify-end gap-3 mt-4 border-t border-slate-100 pt-4">
                        <Link
                            to="/"
                            className="px-8 py-2.5 bg-white border border-slate-300 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50 transition-all shadow-sm text-center min-w-32"
                        >
                            Cancelar
                        </Link>
                        <button
                            type="button"
                            disabled={carregando}
                            onClick={handleGerarContrato}
                            className="px-8 py-2.5 bg-purple-600 text-white font-bold text-xs rounded-xl hover:bg-purple-700 shadow-md shadow-purple-900/20 active:translate-y-px transition-all cursor-pointer min-w-36 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {carregando ? (
                                <>
                                    <Loader2 size={16} className="animate-spin" />
                                    Processando...
                                </>
                            ) : (
                                "Gerar Contrato"
                            )}
                        </button>
                    </div>
                </div>
            )}

            {etapa === 2 && contratoFinal && (
                <LocacaoSucesso contrato={contratoFinal} onNovaLocacao={handleReset} />
            )}

            <ModalAdicionarEquipamento
                aberto={modalEquipAberto}
                onClose={() => setModalEquipAberto(false)}
                onAdicionar={handleAdicionarItem}
            />
        </div>
    );
}