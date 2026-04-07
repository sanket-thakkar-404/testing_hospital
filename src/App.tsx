import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import DepartmentDetail from "./pages/DepartmentDetail.tsx";
import DepartmentsPage from "./pages/DepartmentsPage.tsx";
import DoctorsPage from "./pages/DoctorsPage.tsx";
import DoctorDetail from "./pages/DoctorDetail.tsx";
import BookAppointment from "./pages/BookAppointment.tsx";
import AdminPanel from "./pages/LoginPage.tsx";
import AboutPage from "./pages/AboutPage.tsx";
import NotFound from "./pages/NotFound.tsx";
import GalleryPage from "./pages/GalleryPage.tsx";
import Contact from "./pages/Contact.tsx";
import ScrollToTop from "./components/ScrollToTop.tsx";
import FeedbackPage from "./pages/FeedbackPage.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
      <ScrollToTop/>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/departments" element={<DepartmentsPage />} />
          <Route path="/departments/:slug" element={<DepartmentDetail />} />
          <Route path="/doctors" element={<DoctorsPage />} />
          <Route path="/doctors/:id" element={<DoctorDetail />} />
          <Route path="/book-appointment" element={<BookAppointment />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/feedback" element={<FeedbackPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/login" element={<AdminPanel />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
