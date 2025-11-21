// Point d'entrée principal de l'application React
import { Toaster } from "@/components/ui/toaster"; // Composant pour les toasts (shadcn)
import { Toaster as Sonner } from "@/components/ui/sonner"; // Composant Sonner pour les notifications
import { TooltipProvider } from "@/components/ui/tooltip"; // Provider pour les tooltips
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"; // Client React Query pour la gestion du cache
import { BrowserRouter, Routes, Route } from "react-router-dom"; // Composants de routing
import { Layout } from "./components/Layout"; // Layout principal avec sidebar
import Dashboard from "./pages/Dashboard"; // Page Dashboard
import Vision from "./pages/Vision"; // Page Vision
import Code from "./pages/Code"; // Page Code
import Memory from "./pages/Memory"; // Page Mémoire
import Jobs from "./pages/Jobs"; // Page Jobs
import Logs from "./pages/Logs"; // Page Logs
import NotFound from "./pages/NotFound"; // Page 404

// Crée une instance du QueryClient pour React Query
const queryClient = new QueryClient();

// Composant principal App
const App = () => (
  // Provider React Query pour toute l'application
  <QueryClientProvider client={queryClient}>
    {/* Provider pour les tooltips de shadcn */}
    <TooltipProvider>
      {/* Composant Toaster pour les notifications shadcn */}
      <Toaster />
      {/* Composant Sonner pour les notifications toast */}
      <Sonner />
      {/* Router pour la navigation */}
      <BrowserRouter>
        <Routes>
          {/* Route avec Layout (sidebar + contenu) */}
          <Route element={<Layout />}>
            {/* Page Dashboard (route par défaut) */}
            <Route path="/" element={<Dashboard />} />
            {/* Page Vision (analyse de documents) */}
            <Route path="/vision" element={<Vision />} />
            {/* Page Code (génération de code) */}
            <Route path="/code" element={<Code />} />
            {/* Page Mémoire (RAG / base vectorielle) */}
            <Route path="/memory" element={<Memory />} />
            {/* Page Jobs (gestion des tâches) */}
            <Route path="/jobs" element={<Jobs />} />
            {/* Page Logs (journaux système) */}
            <Route path="/logs" element={<Logs />} />
          </Route>
          {/* Route catch-all pour les 404 (en dehors du Layout) */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

// Exporte le composant App
export default App;
