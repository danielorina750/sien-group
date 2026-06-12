import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import About from "./pages/About.tsx";
import Sectors from "./pages/Sectors.tsx";
import Architecture from "./pages/Architecture.tsx";
import Engineering from "./pages/Engineering.tsx";
import ConstructionManagement from "./pages/ConstructionManagement.tsx";
import Projects from "./pages/Projects.tsx";
import ProjectDetail from "./pages/ProjectDetail.tsx";
import Newsletter from "./pages/Newsletter.tsx";
import Contact from "./pages/Contact.tsx";
import NotFound from "./pages/NotFound.tsx";
import { AdminAuthProvider } from "./admin/AdminAuth";
import { AdminStoreProvider } from "./admin/AdminStore";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProjects from "./pages/admin/AdminProjects";
import AdminArticles from "./pages/admin/AdminArticles";
import AdminInquiries from "./pages/admin/AdminInquiries";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AdminAuthProvider>
          <AdminStoreProvider>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/sectors" element={<Sectors />} />
              <Route path="/architecture" element={<Architecture />} />
              <Route path="/engineering" element={<Engineering />} />
              <Route path="/construction-management" element={<ConstructionManagement />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:slug" element={<ProjectDetail />} />
              <Route path="/newsletter" element={<Newsletter />} />
              <Route path="/contact" element={<Contact />} />

              {/* Admin */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/projects" element={<AdminProjects />} />
              <Route path="/admin/articles" element={<AdminArticles />} />
              <Route path="/admin/inquiries" element={<AdminInquiries />} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </AdminStoreProvider>
        </AdminAuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
