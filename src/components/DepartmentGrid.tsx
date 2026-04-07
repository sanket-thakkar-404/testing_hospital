import { Link } from "react-router-dom";
import { departments } from "@/data/departments";
import { Heart, Brain, Bone, Baby, Sparkles, Scissors, ArrowRight, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeader from "./common/SectionHeader";

const iconMap: Record<string, LucideIcon> = {
  Heart, Brain, Bone, Baby, Sparkles, Scissors,
};
const visibleDepartments = departments.slice(0, 6);

export default function DepartmentGrid() {
  return (
    <section id="departments" className="py-16 md:py-24">
      <div className="container">
        <SectionHeader label="Specialties" title="Our Departments" description=" Comprehensive care across a wide range of medical specialties, each led by experienced physicians committed to excellence."/>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleDepartments.map((dept, i) => {
            const Icon = iconMap[dept.icon] || Heart;
            return (
              <motion.div
                key={dept.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <Link
                  to={`/departments/${dept.slug}`}
                  className="group flex flex-col rounded-xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:shadow-card-hover hover:border-secondary hover:-translate-y-1"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent">
                    <Icon className="h-6 w-6 text-accent-foreground" />
                  </div>
                  <h3 className="heading-3 text-foreground mb-2 text-lg">{dept.name}</h3>
                  <p className="body-sm text-muted-foreground mb-4 flex-1">{dept.shortDesc}</p>
                  <div className="flex items-center gap-1 ui-text text-primary group-hover:gap-2 transition-all">
                    Learn More <ArrowRight className="h-4 w-4" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/departments"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-muted transition"
          >
            View All Departments
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
