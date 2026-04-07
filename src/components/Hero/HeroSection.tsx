import { useState, useEffect, useCallback } from "react";
import { heroSlides } from "@/data/heroSlides";
import StatsStrip from "./StatsStrip";
import HeroSlider from "./HeroSlider";
import HeroContent from "./HeroContent";
import SliderControls from "../common/SliderControls";
import SliderDots from "../common/SliderDots";



export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent((p) => (p + 1) % heroSlides.length), []);
  const prev = useCallback(() => setCurrent((p) => (p - 1 + heroSlides.length) % heroSlides.length), []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative overflow-hidden">
      {/* Full-width image slider */}
      <div className="relative h-[60vh] sm:h-[70vh] lg:h-[85vh] w-full">
        <HeroSlider current={current} />

        {/* Content */}
        <HeroContent slide={heroSlides[current]} />

        {/* Navigation arrows */}
        <SliderControls onPrev={prev} onNext={next} />
        {/* Slide indicators */}
        <SliderDots current={current} setCurrent={setCurrent} />
      </div>

      {/* Stats strip */}
      <StatsStrip />
    </section>
  );
}
