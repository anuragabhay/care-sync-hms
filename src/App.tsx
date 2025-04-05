
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/hooks/use-theme";
import MainLayout from "@/components/layout/main-layout";
import Dashboard from "@/pages/Dashboard";
import Patients from "@/pages/Patients";
import Appointments from "@/pages/Appointments";
import EHR from "@/pages/EHR";
import Reports from "@/pages/Reports";
import Reception from "@/pages/Reception";
import Billing from "@/pages/Billing";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<MainLayout><Dashboard /></MainLayout>} />
            <Route path="/patients" element={<MainLayout><Patients /></MainLayout>} />
            <Route path="/appointments" element={<MainLayout><Appointments /></MainLayout>} />
            <Route path="/ehr" element={<MainLayout><EHR /></MainLayout>} />
            <Route path="/reception" element={<MainLayout><Reception /></MainLayout>} />
            <Route path="/billing" element={<MainLayout><Billing /></MainLayout>} />
            <Route path="/pharmacy" element={<MainLayout><div className="p-6">Pharmacy Module Under Construction</div></MainLayout>} />
            <Route path="/laboratory" element={<MainLayout><div className="p-6">Laboratory Module Under Construction</div></MainLayout>} />
            <Route path="/emergency" element={<MainLayout><div className="p-6">Emergency Module Under Construction</div></MainLayout>} />
            <Route path="/inpatient" element={<MainLayout><div className="p-6">Inpatient Module Under Construction</div></MainLayout>} />
            <Route path="/inventory" element={<MainLayout><div className="p-6">Inventory Module Under Construction</div></MainLayout>} />
            <Route path="/staff" element={<MainLayout><div className="p-6">Staff Module Under Construction</div></MainLayout>} />
            <Route path="/insurance" element={<MainLayout><div className="p-6">Insurance Module Under Construction</div></MainLayout>} />
            <Route path="/reports" element={<MainLayout><Reports /></MainLayout>} />
            <Route path="/settings" element={<MainLayout><div className="p-6">Settings Module Under Construction</div></MainLayout>} />
            {/* Catch-all route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
