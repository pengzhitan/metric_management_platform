import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import ProductIntroduction from "@/pages/ProductIntroduction";
import SupplyChainHome from "@/pages/SupplyChain/SupplyChainHome";
import ModuleDetail from "@/pages/SupplyChain/ModuleDetail";
import KnowledgeMap from "@/pages/SupplyChain/KnowledgeMap";
import SearchResults from "@/pages/SupplyChain/SearchResults";
import Knowledge from "@/pages/Knowledge";
import DocumentViewer from "@/pages/DocumentViewer";


export default function App() {
  // Get the base URL from Vite environment variables
  const basename = import.meta.env.BASE_URL;

  return (
    <Router basename={basename}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<ProductIntroduction />} />
        <Route path="/supply-chain" element={<SupplyChainHome />} />
        <Route path="/supply-chain/module/:id" element={<ModuleDetail />} />
        <Route path="/supply-chain/knowledge-map" element={<KnowledgeMap />} />
        <Route path="/supply-chain/search" element={<SearchResults />} />
        <Route path="/knowledge" element={<Knowledge />} />
        <Route path="/documents/:id" element={<DocumentViewer />} />

        <Route path="/other" element={<div className="text-center text-xl">Other Page - Coming Soon</div>} />
      </Routes>
    </Router>
  );
}
