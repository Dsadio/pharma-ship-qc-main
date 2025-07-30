import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import NewOrder from "./pages/NewOrder";
import Pharmacies from "./pages/Pharmacies";
import Suivi from "./pages/Suivi";
import Reglementation from "./pages/Reglementation";
import Certifications from "./pages/Certifications";
import Legal from "./pages/Legal";
import NotFound from "./pages/NotFound";
import ClientOnly from "@/components/ClientOnly";

const queryClient = new QueryClient();

const App = () => (
  <ClientOnly>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/new-order" element={<NewOrder />} />
              <Route path="/pharmacies" element={<Pharmacies />} />
              <Route path="/suivi" element={<Suivi />} />
              <Route path="/reglementation" element={<Reglementation />} />
              <Route path="/certifications" element={<Certifications />} />
              <Route path="/legal" element={<Legal />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  </ClientOnly>
);

export default App;
