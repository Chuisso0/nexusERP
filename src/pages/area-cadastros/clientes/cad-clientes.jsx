import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, ArrowLeft, Loader2 } from "lucide-react";
import api from "../../../services/api";

export default function CadastroCliente() {
    const navigate = useNavigate();

    const [tipoPessoa, setTipoPessoa] = useState("fisica");
    const [cliente, setCliente] = useState({
        nomeRazao: "",
        cpfCnpj: "",
        rgInscricao: "",
        dataNascFundacao: "",
        telefone: "",
        email: "",
        cep: "",
        telefone2: "",
        endereco: "",
        bairro: "",
        estado: ""
    });

    const formatarCpfCnpj = (valor, tipo) => {
        const apenasDigitos = valor.replace(/\D/g, "");
        if (tipo === "fisica") {
            // Máscara CPF: 000.000.000-00
            return apenasDigitos
                .slice(0, 11)
                .replace(/(\d{3})(\d)/, "$1.$2")
                .replace(/(\d{3})(\d)/, "$1.$2")
                .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
        }
        // Máscara CNPJ: 00.000.000/0000-00
        return apenasDigitos
            .slice(0, 14)
            .replace(/(\d{2})(\d)/, "$1.$2")
            .replace(/(\d{3})(\d)/, "$1.$2")
            .replace(/(\d{3})(\d)/, "$1/$2")
            .replace(/(\d{4})(\d{1,2})$/, "$1-$2");
    };

    const formatarRgIe = (valor, tipo) => {
        if (tipo === "fisica") {
            // Máscara RG: 00.000.000-0 ou com dígito X
            const limpo = valor.replace(/[^0-9xX]/g, "").slice(0, 9);
            return limpo
                .replace(/^(\d{2})(\d)/, "$1.$2")
                .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
                .replace(/\.(\d{3})([0-9xX]{1})$/, ".$1-$2")
                .toUpperCase();
        }

        // Máscara Inscrição Estadual (PJ): formatação progressiva com pontos e traço
        const apenasDigitos = valor.replace(/\D/g, "").slice(0, 14);

        if (apenasDigitos.length <= 8) {
            // Padrão 8 dígitos (ex: RJ: 00.000.00-0)
            return apenasDigitos
                .replace(/^(\d{2})(\d)/, "$1.$2")
                .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
                .replace(/\.(\d{3})(\d{2})(\d{1})$/, ".$1.$2-$3");
        }

        // Padrão longo (9 a 14 dígitos): agrupa de 3 em 3 com traço no final
        return apenasDigitos
            .replace(/^(\d{3})(\d)/, "$1.$2")
            .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
            .replace(/^(\d{3})\.(\d{3})\.(\d{3})(\d)/, "$1.$2.$3.$4")
            .replace(/(\d+)(\d{1})$/, "$1-$2");
    };

    const formatarTelefone = (valor) => {
        const apenasDigitos = valor.replace(/\D/g, "").slice(0, 11);
        if (apenasDigitos.length <= 10) {
            // Fixo / celular antigo: (00) 0000-0000
            return apenasDigitos
                .replace(/(\d{2})(\d)/, "($1) $2")
                .replace(/(\d{4})(\d{1,4})$/, "$1-$2");
        }
        // Celular com 9 dígitos: (00) 00000-0000
        return apenasDigitos
            .replace(/(\d{2})(\d)/, "($1) $2")
            .replace(/(\d{5})(\d{1,4})$/, "$1-$2");
    };

    const formatarCep = (valor) => {
        return valor
            .replace(/\D/g, "")
            .slice(0, 8)
            .replace(/(\d{5})(\d{1,3})$/, "$1-$2");
    };



    const [carregando, setCarregando] = useState(false);

    const handleSalvar = async (e) => {
        e.preventDefault();
        setCarregando(true);

        // Mapeia o estado do formulário para o schema do backend
        const payload = {
            tipo_pessoa: tipoPessoa === "fisica" ? "PF" : "PJ",
            nome_razao_social: cliente.nomeRazao.trim(),
            cpf_cnpj: cliente.cpfCnpj.trim(),
            rg_ie: cliente.rgInscricao.trim() || null,
            // Evita erro de sintaxe de data no Postgres se o campo estiver vazio
            data_nascimento: cliente.dataNascFundacao ? cliente.dataNascFundacao : null,
            telefone: cliente.telefone.trim(),
            telefone_2: cliente.telefone2.trim() || null,
            email: cliente.email.trim() || null,
            cep: cliente.cep.trim() || null,
            endereco: cliente.endereco.trim() || null,
            bairro: cliente.bairro.trim() || null,
            estado: cliente.estado.trim().toUpperCase() || null
        };

        try {
            await api.post("/clientes/", payload);
            alert("Cliente cadastrado com sucesso!");

            // Limpa o formulário após salvar
            setCliente({
                nomeRazao: "",
                cpfCnpj: "",
                rgInscricao: "",
                dataNascFundacao: "",
                telefone: "",
                email: "",
                cep: "",
                telefone2: "",
                endereco: "",
                bairro: "",
                estado: ""
            });

            // Se preferir redirecionar para a listagem ou home:
            // navigate("/");

        } catch (erro) {
            console.error("Erro ao cadastrar cliente:", erro);
            const detalhe = erro.response?.data?.detail || "Erro de comunicação com o servidor.";
            alert(`Falha ao cadastrar cliente: ${detalhe}`);
        } finally {
            setCarregando(false);
        }
    };

    return (
        <div className="ml-5 p-2 animate-fade-in text-slate-900">

            {/* 1. CABEÇALHO DA PÁGINA */}
            <div id="header" className="flex items-center gap-4 mb-8">
                <Link
                    to="/"
                    className="p-2 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-purple-600 hover:border-purple-200 transition-all shadow-sm md:flex hidden"
                >
                    <ArrowLeft size={20} />
                </Link>
                <div>
                    <h1 className="text-black text-3xl font-bold tracking-tight">Cadastrar Cliente</h1>
                    <p className="text-gray-500 text-sm font-semibold tracking-wider uppercase mt-1">
                        Cadastrar cliente novo no sistema
                    </p>
                </div>
            </div>

            {/* 2. ÁREA DO FORMULÁRIO */}
            <div className="flex items-start justify-center w-full pb-12">
                <div className="bg-white w-full max-w-4xl p-8 md:p-10 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col gap-6">

                    {/* TOPO DO CARD */}
                    <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
                        <div className="w-14 h-14 bg-purple-600 text-white rounded-full flex items-center justify-center shrink-0 shadow-md shadow-purple-200">
                            <User size={26} strokeWidth={2.5} />
                        </div>
                        <h2 className="text-black text-2xl font-bold tracking-tight">Dados do Cliente</h2>
                    </div>

                    {/* FORMULÁRIO */}
                    <form onSubmit={handleSalvar} className="flex flex-col gap-6 mt-2">

                        {/* SELEÇÃO: Pessoa Física / Pessoa Jurídica */}
                        <div className="flex items-center gap-6 mb-2">
                            <label className="flex items-center gap-2 font-bold text-sm cursor-pointer select-none">
                                <input
                                    type="radio"
                                    name="tipoPessoa"
                                    value="fisica"
                                    checked={tipoPessoa === "fisica"}
                                    onChange={() => setTipoPessoa("fisica")}
                                    className="w-4 h-4 accent-purple-600 cursor-pointer"
                                />
                                Pessoa Física
                            </label>
                            <label className="flex items-center gap-2 font-bold text-sm cursor-pointer select-none">
                                <input
                                    type="radio"
                                    name="tipoPessoa"
                                    value="juridica"
                                    checked={tipoPessoa === "juridica"}
                                    onChange={() => setTipoPessoa("juridica")}
                                    className="w-4 h-4 accent-purple-600 cursor-pointer"
                                />
                                Pessoa Jurídica
                            </label>
                        </div>

                        {/* GRID PRINCIPAL DE INPUTS */}
                        <div className="grid grid-cols-1 md:grid-cols-6 gap-x-5 gap-y-4">

                            {/* Linha 1 */}
                            <div className="md:col-span-4 flex flex-col gap-1.5">
                                <label className="text-black text-sm font-bold">
                                    {tipoPessoa === "fisica" ? "Nome Completo:" : "Razão Social:"}
                                </label>
                                <input
                                    type="text"
                                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/10 text-slate-800 text-sm transition-all shadow-sm"
                                    value={cliente.nomeRazao}
                                    onChange={(e) => setCliente({ ...cliente, nomeRazao: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="md:col-span-2 flex flex-col gap-1.5">
                                <label className="text-black text-sm font-bold">
                                    {tipoPessoa === "fisica" ? "CPF:" : "CNPJ:"}
                                </label>
                                <input
                                    type="text"
                                    placeholder={tipoPessoa === "fisica" ? "000.000.000-00" : "00.000.000/0000-00"}
                                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/10 text-slate-800 text-sm transition-all shadow-sm"
                                    value={cliente.cpfCnpj}
                                    onChange={(e) => setCliente({ ...cliente, cpfCnpj: formatarCpfCnpj(e.target.value, tipoPessoa) })}
                                    required
                                />
                            </div>

                            {/* Linha 2 */}
                            <div className="md:col-span-2 flex flex-col gap-1.5">
                                <label className="text-black text-sm font-bold">
                                    {tipoPessoa === "fisica" ? "RG:" : "Inscrição Estadual:"}
                                </label>
                                <input
                                    type="text"
                                    placeholder={tipoPessoa === "fisica" ? "00.000.000-0" : "00.000.00-0"}
                                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/10 text-slate-800 text-sm transition-all shadow-sm"
                                    value={cliente.rgInscricao}
                                    onChange={(e) =>
                                        setCliente({
                                            ...cliente,
                                            rgInscricao: formatarRgIe(e.target.value, tipoPessoa)
                                        })
                                    }
                                />
                            </div>

                            <div className="md:col-span-2 flex flex-col gap-1.5">
                                <label className="text-black text-sm font-bold">
                                    {tipoPessoa === "fisica" ? "Data de Nasc.:" : "Fundação:"}
                                </label>
                                <input
                                    type="date"
                                    className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/10 text-slate-800 text-sm transition-all shadow-sm cursor-pointer"
                                    value={cliente.dataNascFundacao}
                                    onChange={(e) => setCliente({ ...cliente, dataNascFundacao: e.target.value })}
                                />
                            </div>

                            <div className="md:col-span-2 flex flex-col gap-1.5">
                                <label className="text-black text-sm font-bold">Telefone:</label>
                                {/* Telefone 1 */}
                                <input
                                    type="text"
                                    placeholder="(00) 00000-0000"
                                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/10 text-slate-800 text-sm transition-all shadow-sm"
                                    value={cliente.telefone}
                                    onChange={(e) => setCliente({ ...cliente, telefone: formatarTelefone(e.target.value) })}
                                    required
                                />
                            </div>

                            {/* Linha 3 */}
                            <div className="md:col-span-2 flex flex-col gap-1.5">
                                <label className="text-black text-sm font-bold">Email:</label>
                                <input
                                    type="email"
                                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/10 text-slate-800 text-sm transition-all shadow-sm"
                                    value={cliente.email}
                                    onChange={(e) => setCliente({ ...cliente, email: e.target.value })}
                                />
                            </div>

                            <div className="md:col-span-2 flex flex-col gap-1.5">
                                <label className="text-black text-sm font-bold">CEP:</label>
                                <input
                                    type="text"
                                    placeholder="00000-000"
                                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/10 text-slate-800 text-sm transition-all shadow-sm"
                                    value={cliente.cep}
                                    onChange={(e) => setCliente({ ...cliente, cep: formatarCep(e.target.value) })}
                                />
                            </div>

                            <div className="md:col-span-2 flex flex-col gap-1.5">
                                <label className="text-black text-sm font-bold">Telefone 2:</label>
                                <input
                                    type="text"
                                    placeholder="(00) 00000-0000"
                                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/10 text-slate-800 text-sm transition-all shadow-sm"
                                    value={cliente.telefone2}
                                    onChange={(e) => setCliente({ ...cliente, telefone2: formatarTelefone(e.target.value) })}
                                />
                            </div>

                            {/* Linha 4 */}
                            <div className="md:col-span-4 flex flex-col gap-1.5">
                                <label className="text-black text-sm font-bold">Endereço:</label>
                                <input
                                    type="text"
                                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/10 text-slate-800 text-sm transition-all shadow-sm"
                                    value={cliente.endereco}
                                    onChange={(e) => setCliente({ ...cliente, endereco: e.target.value })}
                                />
                            </div>

                            <div className="md:col-span-1.5 md:flex-1 flex flex-col gap-1.5">
                                <label className="text-black text-sm font-bold">Bairro:</label>
                                <input
                                    type="text"
                                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/10 text-slate-800 text-sm transition-all shadow-sm"
                                    value={cliente.bairro}
                                    onChange={(e) => setCliente({ ...cliente, bairro: e.target.value })}
                                />
                            </div>

                            <div className="md:col-span-0.5 flex flex-col gap-1.5">
                                <label className="text-black text-sm font-bold">Estado:</label>
                                <input
                                    type="text"
                                    maxLength="2"
                                    placeholder="RJ"
                                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/10 text-slate-800 text-sm uppercase transition-all shadow-sm text-center placeholder:text-slate-300"
                                    value={cliente.estado}
                                    onChange={(e) => setCliente({ ...cliente, estado: e.target.value })}
                                />
                            </div>

                        </div>

                        {/* DIVISOR */}
                        <div className="border-t border-slate-200 my-2"></div>

                        {/* BOTÕES DE AÇÃO */}
                        <div className="flex items-center justify-end gap-4">
                            <Link
                                to="/"
                                className="px-8 py-2.5 bg-white border border-slate-400 text-black font-bold text-base rounded-xl hover:bg-slate-50 hover:border-slate-500 transition-all shadow-sm text-center min-w-35"
                            >
                                Cancelar
                            </Link>

                            <button
                                type="submit"
                                disabled={carregando}
                                className="px-8 py-2.5 bg-purple-600 text-white font-bold text-base rounded-xl hover:bg-purple-700 active:translate-y-px transition-all cursor-pointer min-w-50 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed shadow-md shadow-purple-900/20"
                            >
                                {carregando ? (
                                    <>
                                        <Loader2 size={18} className="animate-spin" />
                                        Cadastrando...
                                    </>
                                ) : (
                                    "Cadastrar Cliente"
                                )}
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}