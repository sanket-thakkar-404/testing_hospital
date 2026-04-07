import { motion } from "framer-motion";
import { Shield, Clock, Users } from "lucide-react";

const stats = [
  { icon: Shield, label: "Board-Certified Doctors", value: "50+" },
  { icon: Clock, label: "Emergency Response", value: "24/7" },
  { icon: Users, label: "Patients Treated", value: "100K+" },
];

export default function StatsStrip() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="bg-card border-b border-border"
    >
      <div className="container py-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex items-center gap-4 rounded-xl border border-border bg-background p-4 shadow-card"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent">
              <stat.icon className="h-5 w-5 text-accent-foreground" />
            </div>

            <div>
              <p className="text-xl font-bold text-foreground tabular-nums">
                {stat.value}
              </p>
              <p className="body-sm text-muted-foreground">
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}