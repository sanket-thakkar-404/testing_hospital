import { Link } from "react-router-dom";
import { User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function DoctorCard({ doc, index = 0 }) {
  return (
    <motion.div
      key={doc.id}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="text-center group"
    >
      {/* Image */}
      <Link to={`/doctors/${doc.id}`} className="block mb-5">
        <div className="mx-auto h-48 w-48 sm:h-56 sm:w-56 rounded-full overflow-hidden ring-4 ring-border bg-muted group-hover:ring-secondary transition-all duration-300 group-hover:scale-105">
          {doc.image ? (
            <img
              src={doc.image}
              alt={doc.name}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center">
              <User className="h-16 w-16 text-muted-foreground" />
            </div>
          )}
        </div>
      </Link>

      {/* Info */}
      <Link to={`/doctors/${doc.id}`}>
        <h3 className="font-bold text-foreground text-lg hover:text-primary transition-colors">
          {doc.name}
        </h3>
      </Link>

      {doc.designation && (
        <p className="text-secondary font-medium text-sm mt-1">
          {doc.designation}
        </p>
      )}

      <p className="text-secondary text-sm mt-1">{doc.education}</p>
      <p className="text-muted-foreground text-sm mt-1">
        {doc.specialization}
      </p>

      {/* Stats */}
      <div className="flex justify-center gap-4 mt-4 text-sm">
        <div>
          <span className="font-bold text-foreground tabular-nums">
            {doc.successfulSurgeries.toLocaleString()}+
          </span>
          <span className="text-muted-foreground ml-1">Surgeries</span>
        </div>
        <div>
          <span className="font-bold text-foreground tabular-nums">
            {doc.patientsServed.toLocaleString()}+
          </span>
          <span className="text-muted-foreground ml-1">Patients</span>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-4 flex justify-center gap-2">
        <Button asChild size="sm" variant="outline">
          <Link to={`/doctors/${doc.id}`}>View Profile</Link>
        </Button>

        <Button asChild size="sm">
          {/* ❗ FIXED */}
          <Link to={`/book-appointment?doctorId=${doc.id}`}>
            Book
          </Link>
        </Button>
      </div>
    </motion.div>
  );
}