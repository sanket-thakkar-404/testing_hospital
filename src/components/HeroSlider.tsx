import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/HeroSlides/hero-3.jpg";
import hero4 from "@/assets/hero-4.jpg";
import hero5 from "@/assets/hero-5.jpg";

const slides = [
  { image: hero1, title: "World-Class Healthcare", subtitle: "Advanced medical care with compassion and excellence" },
  { image: hero2, title: "Expert Medical Team", subtitle: "Experienced specialists dedicated to your health" },
  { image: hero3, title: "State-of-the-Art Facilities", subtitle: "Modern technology for precise diagnosis and treatment" },
  { image: hero4, title: "Patient-Centric Care", subtitle: "Your health and comfort are our top priority" },
  { image: hero5, title: "Trusted by Thousands", subtitle: "Serving Raipur with excellence for over 25 years" },
];

interface HeroSliderProps {
  customSlides?: { image: string; title: string; subtitle?: string }[];
  showCta?: boolean;
}

const HeroSlider = ({ customSlides, showCta = true }: HeroSliderProps) => {
  const activeSlides = customSlides || slides;
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((p) => (p + 1) % activeSlides.length);
  }, [activeSlides.length]);

  const prev = () => {
    setDirection(-1);
    setCurrent((p) => (p - 1 + activeSlides.length) % activeSlides.length);
  };

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const handleSwipe = (e: React.TouchEvent) => {
    const startX = e.changedTouches[0].clientX;
    const el = e.currentTarget;
    const onEnd = (ev: TouchEvent) => {
      const diff = startX - ev.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
      el.removeEventListener("touchend", onEnd);
    };
    el.addEventListener("touchend", onEnd);
  };

  return (
    <div className="relative w-full  h-[60vh] md:h-screen overflow-hidden" onTouchStart={handleSwipe}>
      <AnimatePresence custom={direction} mode="wait">
        <motion.div
          key={current}
          custom={direction}
          initial={{ opacity: 0, x: direction * 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -direction * 100 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <img
            src={activeSlides[current].image}
            alt={activeSlides[current].title}
            className="w-full h-full object-cover"
            width={1920}
            height={1080}
          />
          <div className="absolute inset-0 bg-primary/50 " />
          <div className="absolute inset-0 flex items-center justify-center text-center">
            <div className="container-hospital">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <p className="text-primary-foreground/80 text-center text-sm md:text-base font-medium mb-2">
                  Global Star Hospital, Raipur
                </p>
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-4 max-w-2xl leading-tight">
                  {activeSlides[current].title}
                </h2>
                {activeSlides[current].subtitle && (
                  <p className="text-primary-foreground/90 text-base md:text-lg max-w-lg mb-6">
                    {activeSlides[current].subtitle}
                  </p>
                )}
                {showCta && (
                  <Link
                    to="/appointment"
                    className="inline-block px-6 py-3 md:px-8 md:py-4 rounded-lg bg-secondary text-secondary-foreground font-semibold text-sm md:text-base hover:opacity-90 transition-opacity"
                  >
                    Book Appointment
                  </Link>
                )}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center hover:bg-primary-foreground/30 transition-colors" aria-label="Previous">
        <ChevronLeft className="w-5 h-5 text-primary-foreground" />
      </button>
      <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center hover:bg-primary-foreground/30 transition-colors" aria-label="Next">
        <ChevronRight className="w-5 h-5 text-primary-foreground" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {activeSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
            className={`w-2.5 h-2.5 rounded-full transition-all ${i === current ? "bg-primary-foreground w-8" : "bg-primary-foreground/40"}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
