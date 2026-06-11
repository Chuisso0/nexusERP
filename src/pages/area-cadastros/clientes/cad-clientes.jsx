import { useState } from "react";
import { Link } from "react-router-dom";
import { User, ArrowLeft } from "lucide-react"; // Ícone de usuário para o card

export default function CadastroCliente() {
    // Estado para gerenciar todos os campos do cliente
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

    const handleSalvar = (e) => {
        e.preventDefault();
        console.log("Cliente Cadastrado:", { tipoPessoa, ...cliente });
        alert("Cliente cadastrado com sucesso!");
    };

    return (
        <div className="ml-5 p-2 animate-fade-in text-slate-900">

            {/* 1. CABEÇALHO DA PÁGINA (Padrão NexusERP) */}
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

            {/* 2. ÁREA DO FORMULÁRIO CENTRALIZADO */}
            <div className="flex items-start justify-center w-full pb-12">

                {/* CARD BRANCO CENTRALIZADO */}
                <div className="bg-white w-full max-w-4xl p-8 md:p-10 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col gap-6">

                    {/* TOPO DO CARD: Ícone Roxo + Título do Card */}
                    <div className="flex items-center gap-4">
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

                            {/* Linha 1: Nome (col-span-4) e CPF/CNPJ (col-span-2) */}
                            <div className="md:col-span-4 flex flex-col gap-1.5">
                                <label className="text-black text-sm font-bold">Nome / Razão Social:</label>
                                <input
                                    type="text"
                                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/10 text-slate-800 text-sm transition-all shadow-sm"
                                    value={cliente.nomeRazao}
                                    onChange={(e) => setCliente({ ...cliente, nomeRazao: e.target.value })}
                                />
                            </div>

                            <div className="md:col-span-2 flex flex-col gap-1.5">
                                <label className="text-black text-sm font-bold">{tipoPessoa === "fisica" ? "CPF:" : "CNPJ:"}</label>
                                <input
                                    type="text"
                                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/10 text-slate-800 text-sm transition-all shadow-sm"
                                    value={cliente.cpfCnpj}
                                    onChange={(e) => setCliente({ ...cliente, cpfCnpj: e.target.value })}
                                />
                            </div>

                            {/* Linha 2: RG (col-span-2), Data (col-span-2) e Telefone 1 (col-span-2) */}
                            <div className="md:col-span-2 flex flex-col gap-1.5">
                                <label className="text-black text-sm font-bold">{tipoPessoa === "fisica" ? "RG:" : "Inscrição Estadual:"}</label>
                                <input
                                    type="text"
                                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/10 text-slate-800 text-sm transition-all shadow-sm"
                                    value={cliente.rgInscricao}
                                    onChange={(e) => setCliente({ ...cliente, rgInscricao: e.target.value })}
                                />
                            </div>

                            <div className="md:col-span-2 flex flex-col gap-1.5">
                                <label className="text-black text-sm font-bold">{tipoPessoa === "fisica" ? "Data de Nasc.:" : "Fundação:"}</label>
                                <input
                                    type="date"
                                    className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/10 text-slate-800 text-sm transition-all shadow-sm cursor-pointer"
                                    value={cliente.dataNascFundacao}
                                    onChange={(e) => setCliente({ ...cliente, dataNascFundacao: e.target.value })}
                                />
                            </div>

                            <div className="md:col-span-2 flex flex-col gap-1.5">
                                <label className="text-black text-sm font-bold">Telefone:</label>
                                <input
                                    type="text"
                                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/10 text-slate-800 text-sm transition-all shadow-sm"
                                    value={cliente.telefone}
                                    onChange={(e) => setCliente({ ...cliente, telefone: e.target.value })}
                                />
                            </div>

                            {/* Linha 3: Email (col-span-2), CEP (col-span-2) e Telefone 2 (col-span-2) */}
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
                                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/10 text-slate-800 text-sm transition-all shadow-sm"
                                    value={cliente.cep}
                                    onChange={(e) => setCliente({ ...cliente, cep: e.target.value })}
                                />
                            </div>

                            <div className="md:col-span-2 flex flex-col gap-1.5">
                                <label className="text-black text-sm font-bold">Telefone 2:</label>
                                <input
                                    type="text"
                                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/10 text-slate-800 text-sm transition-all shadow-sm"
                                    value={cliente.telefone2}
                                    onChange={(e) => setCliente({ ...cliente, telefone2: e.target.value })}
                                />
                            </div>

                            {/* Linha 4: Endereço (col-span-4), Bairro (col-span-1.5 ou 1) e Estado (col-span-0.5 ou 1) */}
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

                        {/* DIVISOR SUTIL ANTES DOS BOTÕES */}
                        <div className="border-t border-slate-200 my-2"></div>

                        {/* BOTÕES DE AÇÃO INFERIORES */}
                        <div className="flex items-center justify-end gap-4">

                            {/* Botão Cancelar */}
                            <Link
                                to="/"
                                className="px-8 py-2.5 bg-white border border-slate-400 text-black font-bold text-base rounded-xl hover:bg-slate-50 hover:border-slate-500 transition-all shadow-sm text-center min-w-35"
                            >
                                Cancelar
                            </Link>

                            {/* Botão Cadastrar Cliente */}
                            <button
                                type="submit"
                                className="px-8 py-2.5 bg-purple-600 text-white font-bold text-base rounded-xl hover:bg-purple-700 shadow-md shadow-purple-900/20 active:translate-y-px transition-all cursor-pointer min-w-50"
                            >
                                Cadastrar Cliente
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}