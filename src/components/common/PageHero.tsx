import { motion } from "framer-motion";

interface PageHeroProps {
  label?: string;
  title: string;
  description?: string;
}

export default function PageHero({
  label,
  title,
  description,
}: PageHeroProps) {
  return (
    <section className="bg-primary py-12 md:py-20">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <span className="label-text text-primary-foreground/70 mb-3 block">{label}</span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-foreground mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {title}
              </h1>
              <p className="body-text text-primary-foreground/80 max-w-2xl">
                {description}
              </p>
            </motion.div>
      </div>
    </section>
  );
}