import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import gallery1 from "@/assets/HeroSlides/hospital-photo.jpg";
import gallery2 from "@/assets/Infra-structure.jpg";
import gallery3 from "@/assets/HeroSlides/hero-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";
import SectionHeader from "./common/SectionHeader";

const galleryImages = [
  { src: gallery1, label: "Hospital Exterior" },
  { src: gallery2, label: "Reception & Lobby" },
  { src: gallery3, label: "Operation Theater" },
  { src: gallery4, label: "Patient Room" },
  { src: gallery5, label: "Diagnostic Lab" },
  { src: gallery6, label: "Physiotherapy Center" },
];

export default function GallerySection() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent((p) => (p + 1) % galleryImages.length), []);
  const prev = useCallback(() => setCurrent((p) => (p - 1 + galleryImages.length) % galleryImages.length), []);

  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="py-16 md:py-24 bg-card border-y border-border">
      <div className="container">
          <SectionHeader label="Our Facilities" title="Gallery" description="Take a virtual tour of our state-of-the-art facilities and modern medical infrastructure."/>
        {/* Main Slider */}
        <div className="relative rounded-2xl overflow-hidden aspect-[16/9] max-w-5xl mx-auto mb-6">
          <AnimatePresence mode="wait">
            <motion.img
              key={current}
              src={galleryImages[current].src}
              alt={galleryImages[current].label}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 to-transparent" />
          <div className="absolute bottom-4 left-4">
            <span className="bg-primary/90 text-primary-foreground px-3 py-1.5 rounded-lg text-sm font-medium backdrop-blur-sm">
              {galleryImages[current].label}
            </span>
          </div>

          <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm text-foreground hover:bg-background transition-colors" aria-label="Previous">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm text-foreground hover:bg-background transition-colors" aria-label="Next">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Thumbnails */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 max-w-4xl mx-auto">
          {galleryImages.map((img, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`relative rounded-lg overflow-hidden aspect-square transition-all duration-300 ${
                i === current ? "ring-2 ring-primary scale-105" : "opacity-70 hover:opacity-100"
              }`}
            >
              <img src={img.src} alt={img.label} className="w-full h-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
