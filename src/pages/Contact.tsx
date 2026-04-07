import Layout from "@/components/layout/Layout";
import FadeInSection from "@/components/FadeInSection";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useState } from "react";
import { CheckCircle } from "lucide-react";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const inputClass = "w-full px-4 py-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring";

  return (
    <Layout>
      <div className="relative py-20 bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('/patterns/grid.svg')]" />

        <div className="container-hospital relative z-10 text-center">
          <p className="text-primary-foreground/70 text-sm mb-2">Get in Touch</p>
          <h1 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
            Contact Global Star Hospital
          </h1>
          <p className="text-primary-foreground/80 max-w-xl mx-auto text-sm md:text-base">
            We're here to help you. Reach out for appointments, queries, or emergency support.
          </p>
        </div>
      </div>

      <section className="section-padding">
        <div className="container-hospital max-w-5xl m-auto mt-8 mb-8 ">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <FadeInSection>
              <h2 className="text-2xl font-bold text-foreground mb-6">Contact Information</h2>
              <div className="grid gap-5">
                {[
                  { icon: MapPin, label: "Address", value: "Dindayal Upadhyaya Nagar, Ring Road-1, Near D-Mart, Raipur, Chhattisgarh" },
                  { icon: Phone, label: "Phone", value: "+91 771 123 4567" },
                  { icon: Mail, label: "Email", value: "info@globalstarhospital.com" },
                  { icon: Clock, label: "Opening Hours", value: "Mon – Sat: 8:00 AM – 8:00 PM\nSunday: Emergency Only" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 p-4 rounded-xl border border-border bg-white shadow-sm hover:shadow-md transition"
                  >
                    <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{item.label}</p>
                      <p className="text-sm text-muted-foreground whitespace-pre-line">
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-2xl overflow-hidden shadow-lg border">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.9!2d81.63!3d21.25!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDE1JzAuMCJOIDgxwrAzNycwLjAiRQ!5e0!3m2!1sen!2sin!4v1234567890"
                  className="w-full h-[300px] border-0"
                  loading="lazy"
                  title="Hospital Location"
                />
              </div>
            </FadeInSection>

            {/* Form */}
            <FadeInSection delay={0.2}>
              <h2 className="text-2xl font-bold text-foreground mb-6">Send Us a Message</h2>
              {submitted ? (
                <div className="py-12 text-center bg-white rounded-2xl shadow-sm border">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Message Sent Successfully
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Our team will contact you shortly.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5 p-6 rounded-2xl border border-border bg-white shadow-sm"
                >
                  <input
                    placeholder="Full Name"
                    className={inputClass + " focus:ring-primary"}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />

                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="email"
                      placeholder="Email Address"
                      className={inputClass + " focus:ring-primary"}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                    />
                    <input
                      placeholder="Phone Number"
                      className={inputClass + " focus:ring-primary"}
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>

                  <input
                    placeholder="Subject"
                    className={inputClass + " focus:ring-primary"}
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    required
                  />

                  <textarea
                    placeholder="Your Message"
                    rows={5}
                    className={inputClass + " focus:ring-primary resize-none"}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                  />

                  <button
                    type="submit"
                    className="w-full py-3 rounded-lg bg-primary text-white font-semibold hover:opacity-90 transition"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </FadeInSection>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
