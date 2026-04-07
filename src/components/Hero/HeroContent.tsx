import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function HeroContent({ slide }) {
  return (
    <div className="absolute inset-0 flex items-center">
      <div className="container">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.title}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
            className="max-w-xl"
          >
            <span className="label-text text-accent mb-4 block">Trusted Healthcare Partner</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight text-primary-foreground mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {slide.title}
            </h1>
            <p className="body-text text-primary-foreground/80 mb-8 max-w-lg">
              {slide.subtitle}
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/book-appointment">
                  Book Appointment <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary-foreground/30 text-black hover:bg-primary-foreground/10 hover:text-white">
                <a href="tel:+1234567890">Emergency: 0771 310 4444/45</a>
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}