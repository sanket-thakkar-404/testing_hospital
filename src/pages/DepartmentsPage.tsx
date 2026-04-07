import { Link } from "react-router-dom";
import { departments } from "@/data/departments";
import { Doctors } from "@/data/doctors";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, User } from "lucide-react";
import { Heart, Brain, Bone, Baby, Sparkles, Scissors, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

import deptCardiology from "@/assets/dept-cardiology.jpg";
import deptNeurology from "@/assets/dept-neurology.jpg";
import deptOrthopedics from "@/assets/dept-orthopedics.jpg";
import deptPediatrics from "@/assets/dept-pediatrics.jpg";
import deptDermatology from "@/assets/dept-dermatology.jpg";
import deptSurgery from "@/assets/dept-surgery.jpg";

const iconMap: Record<string, LucideIcon> = { Heart, Brain, Bone, Baby, Sparkles, Scissors };

const deptImageMap: Record<string, string> = {
  cardiology: deptCardiology,
  neurology: deptNeurology,
  orthopedics: deptOrthopedics,
  pediatrics: deptPediatrics,
  dermatology: deptDermatology,
  "general-surgery": deptSurgery,
};

export default function DepartmentsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-primary py-12 md:py-20">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="label-text text-primary-foreground/70 mb-3 block">Specialties</span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-foreground mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Our Departments
              </h1>
              <p className="body-text text-primary-foreground/80 max-w-2xl">
                Comprehensive medical care across a wide range of specialties, led by experienced specialists.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Department List */}
        <section className="py-12 md:py-16">
          <div className="container space-y-12">
            {departments.map((dept, idx) => {
              const Icon = iconMap[dept.icon] || Heart;
              const deptDoctors = Doctors.filter((doc) =>
                dept.doctorIds.includes(doc.id)
              );

              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={dept.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6 }}
                  className="rounded-2xl border border-border bg-card overflow-hidden shadow-card hover:shadow-card-hover transition-shadow"
                >
                  <div className={`grid lg:grid-cols-2 ${isEven ? "" : "lg:[direction:rtl]"}`}>
                    {/* Image */}
                    <div className="relative h-56 sm:h-64 lg:h-auto">
                      <img
                        src={deptImageMap[dept.slug] || deptCardiology}
                        alt={dept.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent lg:bg-gradient-to-r" />
                    </div>

                    {/* Content */}
                    <div className={`p-6 md:p-8 lg:p-10 ${isEven ? "" : "lg:[direction:ltr]"}`}>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent">
                          <Icon className="h-5 w-5 text-accent-foreground" />
                        </div>
                        <h2 className="heading-3 text-foreground">{dept.name}</h2>
                      </div>

                      <p className="body-text text-muted-foreground mb-6">{dept.overview.slice(0, 200)}...</p>

                      {/* Top Doctors */}
                      <div className="mb-6">
                        <p className="ui-text text-foreground mb-3">Lead Specialists</p>
                        <div className="flex flex-wrap gap-3">
                          {deptDoctors.slice(0, 3).map((doc) => (
                            <div key={doc.id} className="flex items-center gap-2 rounded-full bg-muted px-3 py-1.5">
                              <User className="h-4 w-4 text-muted-foreground" />
                              <div>
                                <p className="text-xs font-medium text-foreground">{doc.name}</p>
                                <p className="text-xs text-muted-foreground">{doc.successfulSurgeries.toLocaleString()} surgeries</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Stats row */}
                      <div className="grid grid-cols-2 gap-3 mb-6">
                        {dept.stats.slice(0, 2).map((s) => (
                          <div key={s.label} className="rounded-lg bg-accent/50 p-3">
                            <p className="text-lg font-bold text-primary tabular-nums">{s.value}</p>
                            <p className="text-xs text-muted-foreground">{s.label}</p>
                          </div>
                        ))}
                      </div>

                      {/* Services preview */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {dept.services.slice(0, 4).map((s) => (
                          <span key={s} className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground">{s}</span>
                        ))}
                        {dept.services.length > 4 && (
                          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary font-medium">+{dept.services.length - 4} more</span>
                        )}
                      </div>

                      <Button asChild>
                        <Link to={`/departments/${dept.slug}`}>
                          Explore {dept.name} <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
