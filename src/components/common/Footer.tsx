import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-card">
      <div className="container py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <img src="https://cdn.hexahealth.com/Image/1739423560046-811170223.jpg" alt="global star logo" />
              </div>
              <span className="text-lg font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Global Star</span>
            </div>
            <p className="body-sm text-muted-foreground max-w-xs">
              Providing world-class healthcare with compassion, precision, and a commitment to every patient's well-being.
            </p>
          </div>

          <div>
            <h4 className="ui-text text-foreground mb-4">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              <Link to="/" className="body-sm text-muted-foreground hover:text-foreground transition-colors">Home</Link>
              <Link to="/#departments" className="body-sm text-muted-foreground hover:text-foreground transition-colors">Departments</Link>
              <Link to="/book-appointment" className="body-sm text-muted-foreground hover:text-foreground transition-colors">Book Appointment</Link>
            </nav>
          </div>

          <div>
            <h4 className="ui-text text-foreground mb-4">Contact</h4>
            <div className="flex flex-col gap-3">
              <a href="tel:+1234567890" className="flex items-center gap-2 body-sm text-muted-foreground hover:text-foreground transition-colors">
                <Phone className="h-4 w-4 shrink-0" /> (123) 456-7890
              </a>
              <a href="mailto:info@medcare.com" className="flex items-center gap-2 body-sm text-muted-foreground hover:text-foreground transition-colors">
                <Mail className="h-4 w-4 shrink-0" /> info@globalstarhospital.com
              </a>
              <div className="flex items-start gap-2 body-sm text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                <span>Dindayal Upadhyaya Nagar, Ring Road-1, Near D-Mart, Raipur, Chhattisgarh</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center">
          <p className="body-sm text-muted-foreground">
            © {new Date().getFullYear()} Global Star Hospital. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
