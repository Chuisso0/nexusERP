import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/sidebar/sidebar.jsx";
import Dashboard from "./pages/dashboard/dashboard.jsx";
import Configuracoes from "./pages/configuracoes/configuracoes.jsx";
import CadastroProdutos from "./pages/area-cadastros/produtos/cad-produtos.jsx";
import CadastroClientes from "./pages/area-cadastros/clientes/cad-clientes.jsx";
import MovContratos from "./pages/area-movimentacoes/contratos/mov-contratos.jsx";
import MovDevolucao from "./pages/area-movimentacoes/devolucao/mov-devolucao.jsx";
import MovFinanceiro from "./pages/area-movimentacoes/financeiro/mov-financeiro.jsx";
import RelClientes from "./pages/area-relatorios/clientes/rel-clientes.jsx";
import RelFinanceiro from "./pages/area-relatorios/financeiro/rel-financeiros.jsx";
import RelProdutos from "./pages/area-relatorios/produtos/rel-produtos.jsx";
import NovaLocacao from "./pages/novalocacao/novalocacao.jsx";
// Componentes temporários para o sistema não quebrar com os links novos
const Provisorio = ({ nome }) => (
  <h1 className="text-2xl font-bold text-white">Tela de {nome} (Em construção...) 🚧</h1>
);

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex h-screen bg-[#FAF9FB] overflow-hidden">

        {/* Sua Sidebar estilizada fixa na esquerda */}
        <Sidebar />

        {/* Área da direita onde o conteúdo vai mudar de forma fluida */}
        <main className="flex-1 p-8 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Dashboard nome="Dashboard" />} />
            <Route path="/nova-locacao" element={<NovaLocacao />} />

            <Route path="/cad-produtos" element={<CadastroProdutos nome="cad-Produtos" />} />
            <Route path="/cad-clientes" element={<CadastroClientes nome="cad-Clientes" />} />

            <Route path="/mov-contratos" element={<MovContratos nome="mov-Contratos" />} />
            <Route path="/mov-devolucao" element={<MovDevolucao nome="mov-Devoluções" />} />
            <Route path="/mov-financeiro" element={<MovFinanceiro nome="mov-Financeiro" />} />

            <Route path="/rel-financeiros" element={<RelFinanceiro nome="rel-Financeiros" />} />
            <Route path="/rel-produtos" element={<RelProdutos nome="rel-Produtos" />} />
            <Route path="/rel-clientes" element={<RelClientes nome="rel-Clientes" />} />

            <Route path="/configuracoes" element={<Configuracoes nome="Configurações" />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}

