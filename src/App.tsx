import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import BookDoctor from "./pages/BookDoctor";
import BookTest from "@/pages/BookTest";
import HireNurse from "@/pages/HireNurse";
import Hospitals from "@/pages/Hospitals";
import Chatbot from "@/pages/Chatbot";
import MyMedications from "./pages/MyMedications";
import MyReports from "./pages/MyReports";
import AdminPanel from "./pages/AdminPanel";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="system" storageKey="healthcare-ui-theme">
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
            <Route path="/book-doctor" element={<BookDoctor />} />
            <Route path="/book-test" element={<BookTest />} />
            <Route path="/hire-nurse" element={<HireNurse />} />
            <Route path="/hospitals" element={<Hospitals />} />

            <Route path="/medications" element={<MyMedications />} />
            <Route path="/reports" element={<MyReports />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
