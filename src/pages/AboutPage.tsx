import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Shield, HeartHandshake, Stethoscope, MessageSquare, Award } from "lucide-react";
import { motion } from "framer-motion";

import gallery1 from "@/assets/about-hostipal.jpg";
import gallery3 from "@/assets/about-hostipal.jpg";
import gallery2 from "@/assets/HeroSlides/modern-faclites.jpg";
import FadeInSection from "@/components/FadeInSection";

const facilities = [
  { icon: Shield, title: "Standards of Treatment", desc: "We provide standard treatment & best medical facility in clinic." },
  { icon: Shield, title: "Infection Prevention", desc: "We provide infection prevention & best medical facility in clinic." },
  { icon: HeartHandshake, title: "Quality of Care Services", desc: "We have the patient experience and best facility in the clinic." },
  { icon: Stethoscope, title: "Patient Experience", desc: "We have the patient experience and best facility in the clinic." },
  { icon: MessageSquare, title: "Well Communication", desc: "We provide well communication & best medical facility in clinic." },
  { icon: Award, title: "25+ Years Experience", desc: "We have a 25+ Years Experience and best facility in the clinic." },
];

const orthoFeatures = [
  "Expert Orthopedic Specialists",
  "Cutting-Edge Technology",
  "Comprehensive Orthopedic Services",
  "Minimally Invasive Procedures",
  "Patient-Centric Orthopedic Care",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Banner */}
        <section className="relative h-[40vh] sm:h-[50vh] overflow-hidden">
          <img src={gallery1} alt="Global Star Hospital" className="absolute inset-0 w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-transparent" />
          <div className="absolute inset-0 flex items-end">
            <div className="container pb-8 md:pb-12">
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-foreground mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  About Us
                </h1>
                <div className="flex items-center gap-2 text-primary-foreground/70 text-sm">
                  <Link to="/" className="hover:text-primary-foreground transition-colors">HOME</Link>
                  <span>»</span>
                  <span>ABOUT US</span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">

              {/* LEFT CONTENT */}
              <FadeInSection>
                <span className="text-secondary text-xs font-semibold uppercase tracking-wider">
                  Who We Are
                </span>

                <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-5 leading-tight">
                  About Global Star Hospital
                </h2>

                <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-4">
                  Global Star Hospital is a premier multispecialty healthcare facility located in Raipur, Chhattisgarh.
                  With over <span className="font-semibold text-foreground">2+ years of experience</span>, we have been
                  delivering trusted and affordable healthcare services to the community.
                </p>

                <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-4">
                  Our hospital is equipped with <span className="font-medium text-foreground">state-of-the-art infrastructure</span>,
                  advanced diagnostic tools, and cutting-edge surgical equipment. We provide treatment across
                  16+ specialized departments with experienced professionals.
                </p>

                <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-6">
                  We believe in treating every patient with dignity, compassion, and excellence — ensuring
                  personalized care for every individual.
                </p>

                {/* KEY POINTS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    "25+ Years Experience",
                    "16+ Specialized Departments",
                    "Advanced Technology",
                    "Patient-Centric Care",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-secondary" />
                      <span className="text-sm text-foreground font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </FadeInSection>

              {/* RIGHT IMAGE */}
              <FadeInSection delay={0.2}>
                <div className="relative rounded-2xl overflow-hidden shadow-lg group h-full ">
                  <img
                    src={gallery3}
                    alt="Patient care"
                    className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                  {/* floating badge */}
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur rounded-lg px-4 py-2 shadow-md">
                    <p className="text-xs text-muted-foreground">Trusted Care</p>
                    <p className="text-sm font-semibold text-foreground">2+ Years</p>
                  </div>
                </div>
              </FadeInSection>

            </div>
          </div>
        </section>

        {/* About Content */}
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="grid gap-10 lg:grid-cols-2 items-center h-full">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <img
                  src="https://lh3.googleusercontent.com/gps-cs-s/AHVAwepL-Bq62L9jiWeryC9AFGj4XD0kwYh3MpTmNovh6R7blREYdNG9maCFAlfC_M36_6thpCZf_gwdbqs8RC7VsnCjC3WXmsLPMdmQNki-fiRT8M9VBBhWIzAFdxtKyJ3TgQx-WuqTAw=s1016-k-no"
                  alt="Global Star Hospital Building"
                  className="w-full h-[500px] object-cover rounded-2xl shadow-card"
                  loading="lazy"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="label-text text-secondary mb-3 block">Visit Our Hospital</span>
                <h2 className="heading-2 text-foreground mb-6">Your Trusted Partner in Healthcare in Raipur.</h2>
                <p className="body-text text-muted-foreground mb-6">
                  Global Star Hospital, Raipur understands that your health is your most valuable asset, and we are dedicated to providing you with the highest standard of medical care in Raipur. With a commitment to excellence, compassion, and cutting-edge technology, we strive to be the premier destination for healthcare services in the Chhattisgarh region.
                </p>
                <p className="body-text text-muted-foreground mb-8">
                  From preventive care to specialized treatments, we are dedicated to your health journey, ensuring a healthier and happier Raipur. Your wellness starts here.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {["100% Expert Doctors", "Instant Operation & Appointment", "State of art Orthopedic Center", "Medicine & Instrument"].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-secondary shrink-0" />
                      <span className="text-foreground font-medium text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Orthopedic Center Highlight */}
        <section className="py-16 md:py-24 bg-card border-y border-border">
          <div className="container">
            <div className="grid gap-10 lg:grid-cols-2 items-center">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="label-text text-secondary mb-3 block">We are best in</span>
                <h2 className="heading-2 text-foreground mb-4">State-of-the-Art Orthopedic & Joint Replacement Center</h2>
                <p className="body-text text-muted-foreground mb-6">
                  Your premier destination for advanced orthopedic care in Raipur. Our state-of-the-art orthopedic center is dedicated to providing comprehensive solutions for musculoskeletal health, ensuring a higher standard of treatment and a path to a pain-free life.
                </p>
                <div className="space-y-3">
                  {orthoFeatures.map((f) => (
                    <div key={f} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-secondary shrink-0" />
                      <span className="text-foreground">{f}</span>
                    </div>
                  ))}
                </div>
                <Button asChild className="mt-8">
                  <Link to="/departments/orthopedics">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <img src={gallery2} alt="Hospital Interior" className="rounded-2xl shadow-card w-full h-auto" loading="lazy" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Facilities Grid */}
        <section className="py-16 md:py-24">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <span className="label-text text-secondary mb-3 block">Quality of Care Services</span>
              <h2 className="heading-2 text-foreground mb-4">Exactly What Facilities We Provided</h2>
            </motion.div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {facilities.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="rounded-xl border border-border bg-card p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent">
                    <f.icon className="h-6 w-6 text-accent-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{f.title}</h3>
                  <p className="body-sm text-muted-foreground">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary py-12 md:py-16">
          <div className="container text-center">
            <h2 className="heading-3 text-primary-foreground mb-4">Ready to Experience Quality Healthcare?</h2>
            <p className="body-text text-primary-foreground/80 mb-6 max-w-lg mx-auto">
              Book an appointment today and experience the Global Star difference.
            </p>
            <Button asChild size="lg" variant="secondary">
              <Link to="/book-appointment">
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
