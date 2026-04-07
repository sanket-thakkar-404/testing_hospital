import { useState, useEffect, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { departments } from "@/data/hospital";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Award, User, Stethoscope, Users, TrendingUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const defaultHeroImages = [gallery1, gallery2, gallery3, gallery4, gallery5, gallery6];

export default function DepartmentDetail() {
  const { slug } = useParams();
  const dept = departments.find((d) => d.slug === slug);
  const [heroIdx, setHeroIdx] = useState(0);

  const images = dept?.heroImages?.length ? dept.heroImages : defaultHeroImages;

  const nextHero = useCallback(() => setHeroIdx((p) => (p + 1) % images.length), [images.length]);
  const prevHero = useCallback(() => setHeroIdx((p) => (p - 1 + images.length) % images.length), [images.length]);

  useEffect(() => {
    const timer = setInterval(nextHero, 4000);
    return () => clearInterval(timer);
  }, [nextHero]);

  if (!dept) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container py-20 text-center">
          <h1 className="heading-2 text-foreground mb-4">Department Not Found</h1>
          <Button asChild variant="outline">
            <Link to="/"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Home</Link>
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero with image slider */}
        <section className="relative h-[40vh] sm:h-[50vh] lg:h-[60vh] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={heroIdx}
              src={images[heroIdx]}
              alt={dept.name}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-transparent" />

          {/* Slider Controls */}
          <button onClick={prevHero} className="absolute left-4 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-background/60 backdrop-blur-sm text-foreground hover:bg-background/80 transition-colors" aria-label="Previous">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button onClick={nextHero} className="absolute right-4 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-background/60 backdrop-blur-sm text-foreground hover:bg-background/80 transition-colors" aria-label="Next">
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-10 flex gap-2">
            {images.map((_, i) => (
              <button key={i} onClick={() => setHeroIdx(i)} className={`h-2 rounded-full transition-all duration-300 ${i === heroIdx ? "w-6 bg-primary-foreground" : "w-2 bg-primary-foreground/50"}`} />
            ))}
          </div>

          <div className="absolute inset-0 flex items-end">
            <div className="container pb-8 md:pb-12">
              <Link to="/departments" className="inline-flex items-center gap-1 body-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors mb-4">
                <ArrowLeft className="h-4 w-4" /> All Departments
              </Link>
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {dept.name}
                </h1>
                <p className="body-text text-primary-foreground/80 mt-2 max-w-2xl hidden sm:block">{dept.shortDesc}</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Department Stats */}
        <section className="bg-card border-b border-border">
          <div className="container py-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {dept.stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="text-center p-4 rounded-xl border border-border bg-background"
                >
                  <p className="text-2xl sm:text-3xl font-bold text-primary tabular-nums">{s.value}</p>
                  <p className="body-sm text-muted-foreground mt-1">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="py-12 md:py-16">
          <div className="container">
            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <h2 className="heading-3 text-foreground mb-4">About Our {dept.name} Department</h2>
              <p className="body-text text-muted-foreground max-w-3xl mb-4">{dept.overview}</p>
              {dept.detailedDesc && (
                <p className="body-text text-muted-foreground max-w-3xl whitespace-pre-line">{dept.detailedDesc}</p>
              )}
            </motion.div>
          </div>
        </section>

        {/* Services */}
        <section className="py-12 md:py-16 bg-card border-y border-border">
          <div className="container">
            <h2 className="heading-3 text-foreground mb-6">Services Offered</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {dept.services.map((s, i) => (
                <motion.div
                  key={s}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="flex items-center gap-3 rounded-lg border border-border bg-background p-4 hover:shadow-card transition-shadow"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-secondary" />
                  <span className="text-foreground">{s}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Scope of Treatments */}
        {dept.scopeOfTreatments && (
          <section className="py-12 md:py-16">
            <div className="container">
              <h2 className="heading-3 text-foreground mb-6">Scope of Treatments & Diagnosis</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {dept.scopeOfTreatments.map((t, i) => (
                  <motion.div
                    key={t}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="flex items-center gap-3 rounded-lg border border-border bg-card p-4"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
                    <span className="text-foreground">{t}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Doctors */}
        {dept.doctors.length > 0 && (
          <section className="py-12 md:py-16 bg-card border-y border-border">
            <div className="container">
              <h2 className="heading-3 text-foreground mb-8">Our Specialists</h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {dept.doctors.map((doc, i) => (
                  <motion.div
                    key={doc.id + i}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="rounded-xl border border-border bg-background p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
                  >
                    {/* Doctor Image */}
                    <div className="mb-5 flex justify-center">
                      <div className="h-32 w-32 rounded-full overflow-hidden ring-4 ring-border bg-muted">
                        {doc.image ? (
                          <img src={doc.image} alt={doc.name} className="h-full w-full object-cover" loading="lazy" />
                        ) : (
                          <div className="h-full w-full flex items-center justify-center">
                            <User className="h-12 w-12 text-muted-foreground" />
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="text-center mb-4">
                      <h4 className="font-semibold text-foreground text-lg">{doc.name}</h4>
                      {doc.designation && <p className="text-secondary font-medium text-sm mt-1">{doc.designation}</p>}
                      <p className="body-sm text-muted-foreground mt-1">{doc.education}</p>
                      <p className="body-sm text-secondary font-medium mt-1">{doc.specialization}</p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="rounded-lg bg-accent/50 p-3 text-center">
                        <p className="text-lg font-bold text-foreground tabular-nums">{doc.successfulSurgeries.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">Surgeries</p>
                      </div>
                      <div className="rounded-lg bg-accent/50 p-3 text-center">
                        <p className="text-lg font-bold text-foreground tabular-nums">{doc.patientsServed.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">Patients</p>
                      </div>
                    </div>

                    <p className="body-sm text-muted-foreground mb-4 line-clamp-3">{doc.bio}</p>

                    <div className="flex gap-2">
                      <Button asChild size="sm" variant="outline" className="flex-1">
                        <Link to={`/doctors/${doc.id}`}>View Profile</Link>
                      </Button>
                      <Button asChild size="sm" className="flex-1">
                        <Link to={`/book-appointment?doctor=${doc.name}&dept=${dept.slug}`}>Book</Link>
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Benefits */}
        <section className="py-12 md:py-16">
          <div className="container">
            <h2 className="heading-3 text-foreground mb-6">Patient Benefits</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {dept.benefits.map((b, i) => (
                <motion.div
                  key={b}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-start gap-3 rounded-lg border border-border bg-card p-4"
                >
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent">
                    <CheckCircle2 className="h-3.5 w-3.5 text-accent-foreground" />
                  </div>
                  <span className="text-foreground">{b}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary py-12 md:py-16">
          <div className="container text-center">
            <h2 className="heading-3 text-primary-foreground mb-4">Ready to Schedule a Visit?</h2>
            <p className="body-text text-primary-foreground/80 mb-6 max-w-lg mx-auto">
              Book an appointment with our {dept.name} specialists today.
            </p>
            <Button asChild size="lg" variant="secondary">
              <Link to={`/book-appointment?dept=${dept.slug}`}>
                Book Appointment <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
