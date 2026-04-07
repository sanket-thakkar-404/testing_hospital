import Header from "@/components/common/Header";
import HeroSection from "@/components/Hero/HeroSection";
import DepartmentGrid from "@/components/DepartmentGrid";
import AboutSection from "@/components/About/AboutSection";
import GallerySection from "@/components/GallerySection";
import TestimonialSection from "@/components/TestimonialSection";
import Footer from "@/components/common/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <DepartmentGrid />
        <AboutSection />
        <GallerySection />
        <TestimonialSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
