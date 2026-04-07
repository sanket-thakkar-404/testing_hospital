import { useState } from "react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { Search } from "lucide-react";
import { Doctors } from "@/data/doctors";
import DoctorGrid from "@/components/Doctor/DoctorGrid";
import PageHero from "@/components/common/PageHero";

export default function DoctorsPage() {
  const [search, setSearch] = useState("");
  const filtered = Doctors.filter((d) => {
    return (
      !search ||
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.specialization.toLowerCase().includes(search.toLowerCase())
    );
  })

  const directors = filtered.filter((doc) =>
    doc.designation?.toLowerCase().includes("director")
  );

  const hods = filtered.filter((doc) =>
    doc.designation?.toLowerCase().includes("hod")
  );

  const normalDoctors = filtered.filter(
    (doc) =>
      !doc.designation?.toLowerCase().includes("director") &&
      !doc.designation?.toLowerCase().includes("hod")
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <PageHero label="Our Team" title="Meet Our Doctors" description="Expert physicians dedicated to providing exceptional care across all specialties." />

        {/* Filters */}
        <section className="bg-card border-b border-border sticky top-16 z-40 backdrop-blur supports-[backdrop-filter]:bg-card/80">
          <div className="max-w-7xl mx-auto px-4 py-4">

            {/* SEARCH */}
            <div className="mb-3">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search doctor or specialization..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background pl-10 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Doctor Grid - circular images like reference */}
        <section className="py-6">
          <div className="container">
            {filtered.length === 0 ? (
              <p className="text-center text-muted-foreground py-12">No doctors found matching your search.</p>
            ) : (
              <div>
                <DoctorGrid title="Our Directors" doctors={directors} />
                <DoctorGrid title="Our Doctors" doctors={normalDoctors} />
                <DoctorGrid title="Our HODs" doctors={hods} />
              </div>
            )}
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
