import { motion } from "framer-motion";
import { features } from "@/data/features";

export default function FeaturesGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {features.map((f, i) => (
        <motion.div
          key={f.title}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{
            duration: 0.5,
            delay: i * 0.1,
            ease: [0.2, 0.8, 0.2, 1],
          }}
          className="rounded-xl border border-border bg-background p-6"
        >
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-accent">
            <f.icon className="h-5 w-5 text-accent-foreground" />
          </div>

          <h3 className="font-semibold text-foreground mb-2">
            {f.title}
          </h3>

          <p className="body-sm text-muted-foreground">
            {f.desc}
          </p>
        </motion.div>
      ))}
    </div>
  );
}