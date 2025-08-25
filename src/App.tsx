import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Home from "./pages/Home";
import StudentLogin from "./pages/StudentLogin";
import OrganizationLogin from "./pages/OrganizationLogin";
import Explore from "./pages/Explore";
import NotFound from "./pages/NotFound";
import HowItWorks from "./pages/HowItWorks";
import Helpcentre from "./pages/Helpcentre"; // update path if needed
import ContactUs from "./pages/ContactUs";
import free from "./pages/free";
import TermsOfService from "./pages/TermsOfService"
import AboutUs from "./pages/AboutUs";
import Blog from "./pages/Blog";
import Careers from "./pages/Careers";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import FAQ from "./pages/free";
import EventRegistration from './pages/EventRegistration';




const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="light" storageKey="nowevents-ui-theme">
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/explore" element={<Explore />} />
                <Route path="/student-login" element={<StudentLogin />} />
                <Route path="/org-login" element={<OrganizationLogin />} />
                <Route path="/how-it-works" element={<HowItWorks />} />
                <Route path="/help" element={<Helpcentre />} /> 
                <Route path="/contact" element={<ContactUs />} /> 
                <Route path="/faq" element={<FAQ/>} />
                <Route path="/terms" element={<TermsOfService />} /> 
                <Route path="/about" element={<AboutUs />} /> 
                <Route path="/blog" element={<Blog />} /> 
                <Route path="/careers" element={<Careers />} /> 
                <Route path="/privacy" element={<PrivacyPolicy />} /> 
                <Route path="/register/:eventId" element={<EventRegistration />} />
                
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
