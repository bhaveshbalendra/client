import BlogAccordion from "@/components/home/BlogAccordion";
import EnhancedLeadCaptureSection from "@/components/home/EnhancedLeadCaptureSection";
import Hero from "@/components/home/Hero";
import HorizontalServiceCards from "@/components/home/HorizontalServiceCards";
import HowItWorks from "@/components/home/HowItWorks";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

const Index = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <HorizontalServiceCards />
        <EnhancedLeadCaptureSection />
        <BlogAccordion />
        <HowItWorks />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
