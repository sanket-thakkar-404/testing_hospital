import { useSearchParams } from "react-router-dom";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import AppointmentForm from "@/components/AppointmentForm";

export default function BookAppointment() {
  const [searchParams] = useSearchParams();
  const dept = searchParams.get("dept") || "";

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12 md:py-20">
        <div className="container max-w-2xl">
          <div className="mb-8">
            <span className="label-text text-secondary mb-3 block">Schedule a Visit</span>
            <h1 className="heading-2 text-foreground mb-3">Book an Appointment</h1>
            <p className="body-text text-muted-foreground">
              Please provide your details and we will confirm your appointment within 24 hours.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 sm:p-8 shadow-card">
            <AppointmentForm preselectedDepartment={dept} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
