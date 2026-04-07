import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, CheckCircle, XCircle, ArrowLeft } from "lucide-react";

type Status = "confirmed" | "pending" | "cancelled";

interface Appointment {
  id: number;
  name: string;
  date: string;
  time: string;
  purpose: string;
  status: Status;
}

const initialAppointments: Appointment[] = [
  { id: 1, name: "Rahul Sharma", date: "2026-04-07", time: "10:00 AM", purpose: "General Consultation", status: "confirmed" },
  { id: 2, name: "Priya Patel", date: "2026-04-07", time: "11:30 AM", purpose: "Follow-up Visit", status: "pending" },
  { id: 3, name: "Amit Kumar", date: "2026-04-07", time: "2:00 PM", purpose: "New Patient Intake", status: "confirmed" },
  { id: 4, name: "Sneha Gupta", date: "2026-04-08", time: "9:00 AM", purpose: "Routine Checkup", status: "pending" },
  { id: 5, name: "Vikram Singh", date: "2026-04-08", time: "10:30 AM", purpose: "General Consultation", status: "cancelled" },
  { id: 6, name: "Neha Verma", date: "2026-04-08", time: "1:00 PM", purpose: "Follow-up Visit", status: "confirmed" },
  { id: 7, name: "Rohan Joshi", date: "2026-04-09", time: "11:00 AM", purpose: "Emergency Visit", status: "pending" },
  { id: 8, name: "Kavita Devi", date: "2026-04-09", time: "3:00 PM", purpose: "Routine Checkup", status: "confirmed" },
];

const statusColors: Record<Status, string> = {
  confirmed: "bg-green-100 text-green-800",
  pending: "bg-yellow-100 text-yellow-800",
  cancelled: "bg-red-100 text-red-800",
};

const statusActions: { status: Status; label: string; icon: typeof CheckCircle }[] = [
  { status: "confirmed", label: "Confirm", icon: CheckCircle },
  { status: "cancelled", label: "Cancel", icon: XCircle },
];

export default function Appointments() {
  const [appointments, setAppointments] = useState(initialAppointments);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const filtered = appointments.filter(
    (a) =>
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.purpose.toLowerCase().includes(search.toLowerCase())
  );

  const selected = appointments.find((a) => a.id === selectedId) || null;

  const changeStatus = (id: number, status: Status) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Appointments</h1>
        <p className="text-muted-foreground mt-1">{appointments.length} total appointments</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* List */}
        <div className={`flex-1 space-y-4 ${selectedId ? 'hidden lg:block' : 'block'}`}>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search appointments..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="space-y-2">
            {filtered.map((a) => (
              <div
                key={a.id}
                onClick={() => setSelectedId(a.id)}
                className={`bg-card border border-border rounded-xl p-4 cursor-pointer transition-colors hover:border-accent ${selectedId === a.id ? "border-accent ring-1 ring-accent" : ""
                  }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-foreground">{a.name}</p>
                    <p className="text-sm text-muted-foreground">{a.purpose}</p>
                    <p className="text-xs text-muted-foreground mt-1">{a.date} at {a.time}</p>
                  </div>
                  <Badge className={`${statusColors[a.status]} uppercase text-[10px] tracking-wider border-0`}>
                    {a.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detail - handles mobile visibility */}
        {selected && (
          <div className={`w-full lg:w-80 bg-card border border-border rounded-xl p-6 space-y-4 h-fit lg:sticky lg:top-8 ${selectedId ? 'block' : 'hidden lg:block'}`}>
            <div className="lg:hidden mb-2 border-b border-border pb-4">
              <Button variant="ghost" size="sm" onClick={() => setSelectedId(null)} className="h-8 px-2 -ml-2 text-primary">
                 <ArrowLeft className="h-4 w-4 mr-1" />
                 Back
              </Button>
            </div>
            <h2 className="text-xl font-bold text-foreground">{selected.name}</h2>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Date</p>
                <p className="font-medium text-foreground">{selected.date}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Time</p>
                <p className="font-medium text-foreground">{selected.time}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Purpose</p>
                <p className="font-medium text-foreground">{selected.purpose}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Status</p>
                <Badge className={`${statusColors[selected.status]} uppercase text-[10px] tracking-wider border-0 mt-1`}>
                  {selected.status}
                </Badge>
              </div>
            </div>

            {selected.status === "pending" && (
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Change Status</p>
                <div className="flex gap-2">
                  {statusActions.map((sa) => (
                    <Button
                      key={sa.status}
                      variant="outline"
                      size="sm"
                      className={`flex-1 gap-1 text-xs transition-colors ${
                        sa.status === 'confirmed' 
                          ? 'bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground border-transparent'
                          : 'hover:bg-destructive hover:text-destructive-foreground hover:border-destructive'
                      }`}
                      onClick={() => changeStatus(selected.id, sa.status)}
                    >
                      <sa.icon className="h-3 w-3" />
                      {sa.label}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}