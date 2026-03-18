import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import ClinicalLLM from "./pages/projects/ClinicalLLM.tsx";
import RAGChatbot from "./pages/projects/RAGChatbot.tsx";
import LangGraphFinance from "./pages/projects/LangGraphFinance.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/projects/clinical-llm" element={<ClinicalLLM />} />
          <Route path="/projects/rag-chatbot" element={<RAGChatbot />} />
          <Route path="/projects/langgraph-finance" element={<LangGraphFinance />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
