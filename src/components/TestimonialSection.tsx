import { useState, useEffect, useCallback } from "react";
import { testimonials } from "@/data/testimonials";
import { ChevronLeft, ChevronRight, Star, Play, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "./common/SectionHeader";


export default function TestimonialSection() {
  const [current, setCurrent] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const next = useCallback(() => {
    setCurrent((p) => (p + 1) % testimonials.length);
    setShowVideo(false);
  }, []);
  const prev = useCallback(() => {
    setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);
    setShowVideo(false);
  }, []);

  useEffect(() => {
    if (showVideo) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next, showVideo]);

  const t = testimonials[current];

  return (
    <section className="py-16 md:py-24 bg-card border-y border-border">
      <div className="container">
        <SectionHeader label="Patient Stories" title="What Our Patients Say" description="Real stories from real patients who trusted us with their care." />

        <div className="grid gap-8 lg:grid-cols-2 items-center">
          {/* Video / Visual */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`video-${current}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5 }}
              className="relative  aspect-video rounded-2xl overflow-hidden bg-muted shadow-card"
            >
              {showVideo ? (
                <video
                  src={t.videoUrl}
                  className="absolute inset-0 w-full h-full"
                  autoPlay
                  controls
                />
              ) : (
                <div className="relative w-full h-full">
                  {t.thumbnail ? (
                    <img
                      src={t.thumbnail}
                      alt={t.name}
                     className="absolute inset-0 w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-primary/10">
                      <div className="text-center">
                        <Quote className="h-16 w-16 text-primary/20 mx-auto mb-4" />
                        <p className="heading-3 text-foreground px-8">{t.departmentId}</p>
                        <p className="body-sm text-muted-foreground mt-2">{t.treatment}</p>
                      </div>
                    </div>
                  )}

                  {/* Play Button */}
                  <button
                    onClick={() => setShowVideo(true)}
                    className="absolute inset-0 flex items-center justify-center group"
                    aria-label="Play video"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="h-7 w-7 ml-1" />
                    </div>
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${current}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <blockquote className="body-text text-foreground mb-6 leading-relaxed italic">
                "{t.quote}"
              </blockquote>
              <div>
                <p className="font-semibold text-foreground">{t.name}</p>
                <p className="body-sm text-muted-foreground">{t.treatment} • {t.departmentId}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button onClick={prev} className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-muted-foreground hover:text-foreground hover:border-foreground transition-colors" aria-label="Previous testimonial">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => { setCurrent(i); setShowVideo(false); }}
                className={`h-2 rounded-full transition-all duration-300 ${i === current ? "w-8 bg-primary" : "w-2 bg-border"}`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button onClick={next} className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-muted-foreground hover:text-foreground hover:border-foreground transition-colors" aria-label="Next testimonial">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
