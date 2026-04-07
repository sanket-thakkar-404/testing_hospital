import { motion } from "framer-motion";

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeader({
  label,
  title,
  description,
  align = "left",
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className={`mb-10 md:mb-14 ${
        align === "center" ? "text-center mx-auto" : ""
      }`}
    >
      {label && (
        <span className="label-text text-secondary mb-3 block">
          {label}
        </span>
      )}

      <h2 className="heading-2 text-foreground mb-4">
        {title}
      </h2>

      {description && (
        <p className="body-text text-muted-foreground max-w-2xl">
          {description}
        </p>
      )}
    </motion.div>
  );
}