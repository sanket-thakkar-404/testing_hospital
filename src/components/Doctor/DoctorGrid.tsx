import DoctorCard from "@/components/Doctor/DoctorCard";

interface Doctor {
  id: string;
  // baaki fields tu already use kar raha hai
}

interface DoctorGridProps {
  title: string;
  doctors: Doctor[];
}

export default function DoctorGrid({ title, doctors }: DoctorGridProps) {
  // ❌ important: empty ho toh kuch render hi mat karo
  if (!doctors || doctors.length === 0) return null;

  return (
    <div className="mb-12">
      {/* Heading */}
      <div className="mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2">
          {title}
        </h2>
        <div className="w-16 h-1 bg-primary mt-4 rounded-full"></div>
      </div>

      {/* Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {doctors.map((doc, i) => (
          <DoctorCard key={doc.id} doc={doc} index={i} />
        ))}
      </div>
    </div>
  );
}