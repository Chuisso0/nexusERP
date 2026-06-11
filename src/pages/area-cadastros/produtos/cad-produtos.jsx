import { useState } from "react";
import { Link } from "react-router-dom";
import { Box, ArrowLeft } from "lucide-react"; // Adicionado ArrowLeft para o cabeçalho

export default function Cadastro() {
    const [produto, setProduto] = useState({
        nome: "",
        valorUnitario: "",
        quantidade: "",
        itensIndividuais: false,
        descricao: ""
    });

    const handleSalvar = (e) => {
        e.preventDefault();
        console.log("Produto Cadastrado:", produto);
        alert("Produto cadastrado com sucesso!");
    };

    return (
        <div className="ml-5 p-2 animate-fade-in text-slate-900">

            {/* 1. CABEÇALHO DA PÁGINA (Melhorado com botão voltar opcional) */}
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

            {/* 2. ÁREA DO FORMULÁRIO */}
            <div className="flex items-start justify-center w-full pb-12">

                {/* CARD BRANCO CENTRALIZADO */}
                <div className="bg-white w-full max-w-4xl p-8 md:p-10 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col gap-6">

                    {/* TOPO DO CARD: Ícone Roxo + Título do Card */}
                    <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
                        <div className="w-14 h-14 bg-purple-600 text-white rounded-full flex items-center justify-center shrink-0 shadow-md shadow-purple-200">
                            <Box size={26} strokeWidth={2.5} />
                        </div>
                        <div>
                            <h2 className="text-black text-xl font-bold tracking-tight">Dados do Produto</h2>
                            <p className="text-xs text-slate-400">Preencha os campos obrigatórios para o inventário</p>
                        </div>
                    </div>

                    {/* FORMULÁRIO */}
                    <form onSubmit={handleSalvar} className="flex flex-col gap-6">

                        {/* LINHA 1: Inputs de Nome, Valor e Quantidade */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">

                            {/* Nome do Produto */}
                            <div className="md:col-span-2 flex flex-col gap-2">
                                <label className="text-slate-700 text-sm font-bold ml-0.5">Nome do Produto:</label>
                                <input
                                    type="text"
                                    placeholder="Ex: Betoneira 400L"
                                    className="w-full px-3.5 py-2.5 bg-slate-50/50 border border-slate-300 rounded-xl outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 focus:bg-white text-slate-800 text-sm font-medium transition-all shadow-sm placeholder:text-slate-400"
                                    value={produto.nome}
                                    onChange={(e) => setProduto({ ...produto, nome: e.target.value })}
                                    required
                                />
                            </div>

                            {/* Valor Unitário */}
                            <div className="flex flex-col gap-2">
                                <label className="text-slate-700 text-sm font-bold ml-0.5">Valor Unitário:</label>
                                <input
                                    type="number"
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
                                    placeholder="0"
                                    className="w-full px-3.5 py-2.5 bg-slate-50/50 border border-slate-300 rounded-xl outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 focus:bg-white text-slate-800 text-sm font-medium transition-all shadow-sm placeholder:text-slate-400"
                                    value={produto.quantidade}
                                    onChange={(e) => setProduto({ ...produto, quantidade: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        {/* CHECKBOX: Refinado com accent e transição */}
                        <div className="flex items-center gap-3 py-1">
                            <input
                                type="checkbox"
                                id="itensIndividuais"
                                className="w-4 h-4 rounded border-slate-300 text-purple-600 focus:ring-purple-500/40 accent-purple-600 cursor-pointer h-4 w-4 transition-all"
                                checked={produto.itensIndividuais}
                                onChange={(e) => setProduto({ ...produto, itensIndividuais: e.target.checked })}
                            />
                            <label htmlFor="itensIndividuais" className="text-slate-800 text-sm font-bold cursor-pointer select-none hover:text-slate-900 transition-colors">
                                Criar como Itens Individuais
                            </label>
                        </div>

                        {/* DESCRIÇÃO */}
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

                        {/* DIVISOR */}
                        <div className="border-t border-slate-100 my-1"></div>

                        {/* BOTÕES INFERIORES */}
                        <div className="flex items-center justify-end gap-3.5">
                            <Link
                                to="/"
                                className="px-6 py-2.5 bg-white border border-slate-300 text-slate-700 font-bold text-sm rounded-xl hover:bg-slate-50 hover:text-black hover:border-slate-400 transition-all shadow-sm text-center min-w-[120px]"
                            >
                                Cancelar
                            </Link>

                            <button
                                type="submit"
                                className="px-6 py-2.5 bg-purple-600 text-white font-bold text-sm rounded-xl hover:bg-purple-700 active:bg-purple-800 shadow-md shadow-purple-900/10 active:scale-[0.99] transition-all cursor-pointer min-w-[180px]"
                            >
                                Cadastrar Produto
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}