import { Link, useLocation } from "react-router-dom";
import logoImg from "../../assets/icone-nexus.png";

export default function Sidebar() {
    const location = useLocation();

    // Link ativo com visual limpo e padding vertical calibrado
    const linkAtivo = (path) => {
        return location.pathname === path
            ? "flex items-center gap-3 pl-4 pr-3 py-2 ml-1 bg-purple-950/50 text-white font-semibold rounded-xl border-l-4 border-purple-500 transition-all text-xs lg:text-sm"
            : "flex items-center gap-3 pl-4 pr-3 py-2 text-slate-400 hover:text-slate-200 hover:bg-slate-900/50 rounded-xl transition-all text-xs lg:text-sm";
    };

    return (
        <aside className="w-56 lg:w-64 h-screen bg-slate-950 p-4 lg:p-5 flex flex-col justify-between border-r border-slate-900 text-white select-none shrink-0 sticky top-0">

            {/* Topo: Logo */}
            <div className="flex flex-col gap-4 overflow-hidden h-full">
                <div className="flex items-center gap-3 px-2 py-1">
                    <img src={logoImg} alt="NexusERP Logo" className="w-8 h-8 lg:w-9 lg:h-9 object-contain" />
                    <span className="text-lg lg:text-xl font-bold tracking-wider">NexusERP</span>
                </div>

                {/* Links de Navegação com scrollbar invisível */}
                <nav className="flex flex-col gap-1.5 overflow-y-auto pr-1 h-full scrollbar-none [&::-webkit-scrollbar]:hidden">

                    <Link to="/" className={linkAtivo("/")}>
                        Dashboard
                    </Link>

                    <Link to="/nova-locacao" className={linkAtivo("/nova-locacao")}>
                        Nova Locação
                    </Link>

                    {/* Grupo: Cadastros */}
                    <div className="flex flex-col gap-0.5 mt-1">
                        <span className="text-[10px] lg:text-[11px] font-bold text-slate-600 tracking-wider uppercase px-2 mb-0.5">
                            Cadastros
                        </span>
                        <Link to="/cad-produtos" className={linkAtivo("/cad-produtos")}>Produtos</Link>
                        <Link to="/cad-clientes" className={linkAtivo("/cad-clientes")}>Clientes</Link>
                    </div>

                    {/* Grupo: Movimentações */}
                    <div className="flex flex-col gap-0.5 mt-1">
                        <span className="text-[10px] lg:text-[11px] font-bold text-slate-600 tracking-wider uppercase px-2 mb-0.5">
                            Movimentações
                        </span>
                        <Link to="/mov-contratos" className={linkAtivo("/mov-contratos")}>Contratos</Link>
                        <Link to="/mov-devolucao" className={linkAtivo("/mov-devolucao")}>Devolução</Link>
                        <Link to="/mov-financeiro" className={linkAtivo("/mov-financeiro")}>Financeiro</Link>
                    </div>

                    {/* Grupo: Relatórios */}
                    <div className="flex flex-col gap-0.5 mt-1">
                        <span className="text-[10px] lg:text-[11px] font-bold text-slate-600 tracking-wider uppercase px-2 mb-0.5">
                            Relatórios
                        </span>
                        <Link to="/rel-financeiros" className={linkAtivo("/rel-financeiros")}>Financeiro</Link>
                        <Link to="/rel-produtos" className={linkAtivo("/rel-produtos")}>Produtos</Link>
                        <Link to="/rel-clientes" className={linkAtivo("/rel-clientes")}>Clientes</Link>
                    </div>

                </nav>
            </div>

            {/* Rodapé fixo: Configurações */}
            <div className="pt-3 border-t border-slate-900 bg-slate-950 mt-2">
                <Link to="/configuracoes" className={linkAtivo("/configuracoes")}>
                    Configurações
                </Link>
            </div>

        </aside>
    );
}