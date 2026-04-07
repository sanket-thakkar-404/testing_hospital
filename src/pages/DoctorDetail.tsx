import { useParams, Link } from "react-router-dom";
import { Doctors } from "@/data/doctors";
import { departments } from "@/data/departments";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Award, User, Stethoscope, Users, TrendingUp, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

export default function DoctorDetail() {
  const { id } = useParams();
  const allDoctors = Doctors;
  const doctor = allDoctors.find((d) => d.id === id);
  const dept = departments.find((dep) =>
    dep.doctorIds.some((d) => d === id)
  );

  if (!doctor) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container py-20 text-center">
          <h1 className="heading-2 text-foreground mb-4">Doctor Not Found</h1>
          <Button asChild variant="outline">
            <Link to="/doctors"><ArrowLeft className="mr-2 h-4 w-4" /> All Doctors</Link>
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  const stats = [
    { icon: Stethoscope, label: "Successful Surgeries", value: doctor.successfulSurgeries.toLocaleString() + "+" },
    { icon: Users, label: "Patients Served", value: doctor.patientsServed.toLocaleString() + "+" },
    { icon: TrendingUp, label: "Experience", value: doctor.experience },
    { icon: Award, label: "Awards", value: doctor.awards.length.toString() },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-primary py-12 md:py-20">
          <div className="container">
            <Link to="/doctors" className="inline-flex items-center gap-1 body-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors mb-6">
              <ArrowLeft className="h-4 w-4" /> All Doctors
            </Link>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col sm:flex-row items-start gap-6"
            >
              <div className="h-28 w-28 sm:h-36 sm:w-36 rounded-full overflow-hidden ring-4 ring-primary-foreground/30 bg-primary-foreground/20 shrink-0">
                {doctor.image ? (
                  <img src={doctor.image} alt={doctor.name} className="h-full w-full object-cover" />
                ) : (
                  <div className="h-full w-full flex items-center justify-center">
                    <User className="h-12 w-12 sm:h-16 sm:w-16 text-primary-foreground" />
                  </div>
                )}
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary-foreground mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {doctor.name}
                </h1>
                {doctor.designation && <p className="body-text text-primary-foreground/90 font-medium">{doctor.designation}</p>}
                <p className="body-text text-primary-foreground/80">{doctor.specialization}</p>
                <p className="body-sm text-primary-foreground/60 mt-1">{doctor.education}</p>
                {dept && <p className="body-sm text-primary-foreground/60 mt-1">{dept.name} Department</p>}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-card border-b border-border">
          <div className="container py-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex items-center gap-3 p-4 rounded-xl border border-border bg-background"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent shrink-0">
                    <s.icon className="h-5 w-5 text-accent-foreground" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-foreground tabular-nums">{s.value}</p>
                    <p className="text-xs text-muted-foreground">{s.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Bio */}
        <section className="py-12 md:py-16">
          <div className="container grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-8">
              <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
                <h2 className="heading-3 text-foreground mb-4">About</h2>
                <p className="body-text text-muted-foreground">{doctor.bio}</p>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
                <h2 className="heading-3 text-foreground mb-4">Education & Training</h2>
                <div className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card">
                  <GraduationCap className="h-5 w-5 text-secondary mt-0.5 shrink-0" />
                  <p className="text-foreground">{doctor.education}</p>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
                <h2 className="heading-3 text-foreground mb-4">Awards & Recognition</h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {doctor.awards.map((a) => (
                    <div key={a} className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card">
                      <Award className="h-5 w-5 text-secondary shrink-0" />
                      <span className="text-foreground">{a}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="rounded-xl border border-border bg-card p-6 shadow-card sticky top-20">
                <h3 className="font-semibold text-foreground mb-4">Book a Consultation</h3>
                <p className="body-sm text-muted-foreground mb-4">
                  Schedule an appointment with {doctor.name} for expert medical consultation.
                </p>
                <Button asChild className="w-full">
                  <Link to={`/book-appointment?doctor=${doctor.name}&dept=${dept?.slug || ""}`}>
                    Book Appointment <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>

                {dept && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="body-sm text-muted-foreground mb-2">Department</p>
                    <Link to={`/departments/${dept.slug}`} className="flex items-center gap-2 text-primary hover:underline text-sm font-medium">
                      {dept.name} <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
