import Layout from "@/components/layout/Layout";
import HeroSlider from "@/components/HeroSlider";
import GallerySection from "@/components/GallerySection";
import { gallerySlides } from "@/data/gallerySlides";
import { patientSlides } from "@/data/patients";
import SectionHeader from "@/components/common/SectionHeader";



const Gallery = () => {

  return (
    <Layout>
      <HeroSlider customSlides={gallerySlides} showCta={false} />
      <div className="container mt-10 mb-10">
        <SectionHeader label="Happy Patients" title="Our Patients" description="Real stories from real patients who trusted us with their care." />
      </div>
      <HeroSlider customSlides={patientSlides} showCta={false} />

      <section className="section-padding flex-1 ">
        <div className="container-hospital mt-10 mb-10">
          <GallerySection />
        </div>
      </section>
    </Layout>
  );
};

export default Gallery;
