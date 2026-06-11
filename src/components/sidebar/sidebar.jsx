import { Link, useLocation } from "react-router-dom";
import logoImg from "../../assets/icone-nexus.png";

export default function Sidebar() {
    const location = useLocation();

    // Ajustado para text-sm (tamanho padrão ideal para menus) e py-2.5 para boa área de clique
    const linkAtivo = (path) => {
        return location.pathname === path
            ? "flex items-center gap-3 pl-5 pr-4 py-2.5 ml-2 bg-purple-950/50 text-white font-medium rounded-xl border-l-4 border-purple-500 transition-all text-sm"
            : "flex items-center gap-3 pl-5 pr-4 py-2.5 text-slate-400 hover:text-slate-200 hover:bg-slate-900/50 rounded-xl transition-all text-sm";
    };

    return (
        <aside className="w-64 h-screen bg-slate-950 p-6 flex flex-col justify-between border-r border-slate-900 text-white select-none shrink-0">

            {/* Topo: Logo */}
            <div className="flex flex-col gap-6 overflow-hidden h-full">
                <div className="flex items-center gap-3 px-2">
                    <img src={logoImg} alt="NexusERP Logo" className="w-10 h-10 object-contain" />

                    <span className="text-xl font-bold tracking-wider">NexusERP</span>
                </div>

                {/* Links de Navegação com scrollbar invisível */}
                <nav className="flex flex-col gap-2 overflow-y-auto pr-1 h-full scrollbar-none [&::-webkit-scrollbar]:hidden">

                    {/* Link Solto do Dashboard */}
                    <Link to="/" className={linkAtivo("/")}>
                        Dashboard
                    </Link>

                    <Link to="/nova-locacao" className={linkAtivo("/nova-locacao")}>
                        Nova Locação
                    </Link>

                    {/* Grupo: Cadastros */}
                    <div className="flex flex-col gap-1">
                        {/* Mudou de px-4 para px-2 para encostar mais na esquerda */}
                        <span className="text-[11px] font-bold text-slate-600 tracking-wider uppercase px-2 mb-1">
                            Cadastros
                        </span>
                        <Link to="/cad-produtos" className={linkAtivo("/cad-produtos")}>Produtos</Link>
                        <Link to="/cad-clientes" className={linkAtivo("/cad-clientes")}>Clientes</Link>
                    </div>

                    {/* Grupo: Movimentações */}
                    <div className="flex flex-col gap-1">
                        <span className="text-[11px] font-bold text-slate-600 tracking-wider uppercase px-2 mb-1">
                            Movimentações
                        </span>
                        <Link to="/mov-contratos" className={linkAtivo("/mov-contratos")}>Contratos</Link>
                        <Link to="/mov-devolucao" className={linkAtivo("/mov-devolucao")}>Devolução</Link>
                        <Link to="/mov-financeiro" className={linkAtivo("/mov-financeiro")}>Financeiro</Link>
                    </div>

                    {/* Grupo: Relatórios */}
                    <div className="flex flex-col gap-1">
                        <span className="text-[11px] font-bold text-slate-600 tracking-wider uppercase px-2 mb-1">
                            Relatórios
                        </span>
                        <Link to="/rel-financeiros" className={linkAtivo("/rel-financeiros")}>Financeiro</Link>
                        <Link to="/rel-produtos" className={linkAtivo("/rel-produtos")}>Produtos</Link>
                        <Link to="/rel-clientes" className={linkAtivo("/rel-clientes")}>Clientes</Link>
                    </div>

                </nav>
            </div>

            {/* Rodapé fixo: Configurações */}
            <div className="pt-4 border-t border-slate-900 bg-slate-950 mt-4">
                <Link to="/configuracoes" className={linkAtivo("/configuracoes")}>
                    Configurações
                </Link>
            </div>

        </aside>
    );
}