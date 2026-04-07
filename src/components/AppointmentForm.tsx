import { useState } from "react";
import { departments, saveAppointment } from "@/data/hospital";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface AppointmentFormProps {
  preselectedDepartment?: string;
}

interface FormErrors {
  patientName?: string;
  phone?: string;
  department?: string;
  date?: string;
  time?: string;
}

export default function AppointmentForm({ preselectedDepartment }: AppointmentFormProps) {
  const [form, setForm] = useState({
    patientName: "",
    phone: "",
    department: preselectedDepartment || "",
    doctor: "",
    date: "",
    time: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const selectedDept = departments.find((d) => d.slug === form.department || d.name === form.department);

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!form.patientName.trim()) e.patientName = "Name is required";
    if (!form.phone.trim()) e.phone = "Phone is required";
    else if (!/^\+?[\d\s()-]{7,15}$/.test(form.phone.trim())) e.phone = "Enter a valid phone number";
    if (!form.department) e.department = "Select a department";
    if (!form.date) e.date = "Select a date";
    if (!form.time) e.time = "Select a time";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    // Simulate network delay
    await new Promise((r) => setTimeout(r, 800));
    saveAppointment(form);
    setSubmitting(false);
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent">
          <CheckCircle2 className="h-8 w-8 text-accent-foreground" />
        </div>
        <h3 className="heading-3 text-foreground mb-2">Appointment Requested</h3>
        <p className="body-text text-muted-foreground max-w-md">
          Thank you. We have received your appointment request and will contact you shortly to confirm.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="patientName">Patient Name *</Label>
          <Input
            id="patientName"
            value={form.patientName}
            onChange={(e) => setForm({ ...form, patientName: e.target.value })}
            className={cn("h-12", errors.patientName && "border-destructive")}
            placeholder="Full name"
          />
          {errors.patientName && <p className="text-xs text-destructive">{errors.patientName}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="phone">Phone Number *</Label>
          <Input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={cn("h-12", errors.phone && "border-destructive")}
            placeholder="(123) 456-7890"
          />
          {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label>Department *</Label>
          <Select
            value={form.department}
            onValueChange={(v) => setForm({ ...form, department: v, doctor: "" })}
          >
            <SelectTrigger className={cn("h-12", errors.department && "border-destructive")}>
              <SelectValue placeholder="Select department" />
            </SelectTrigger>
            <SelectContent>
              {departments.map((d) => (
                <SelectItem key={d.id} value={d.slug}>{d.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.department && <p className="text-xs text-destructive">{errors.department}</p>}
        </div>

        <div className="space-y-1.5">
          <Label>Doctor (Optional)</Label>
          <Select
            value={form.doctor}
            onValueChange={(v) => setForm({ ...form, doctor: v })}
            disabled={!selectedDept}
          >
            <SelectTrigger className="h-12">
              <SelectValue placeholder="Any available doctor" />
            </SelectTrigger>
            <SelectContent>
              {selectedDept?.doctors.map((d) => (
                <SelectItem key={d.id} value={d.name}>{d.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="date">Preferred Date *</Label>
          <Input
            id="date"
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            min={new Date().toISOString().split("T")[0]}
            className={cn("h-12", errors.date && "border-destructive")}
          />
          {errors.date && <p className="text-xs text-destructive">{errors.date}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="time">Preferred Time *</Label>
          <Input
            id="time"
            type="time"
            value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
            className={cn("h-12", errors.time && "border-destructive")}
          />
          {errors.time && <p className="text-xs text-destructive">{errors.time}</p>}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="message">Message (Optional)</Label>
        <Textarea
          id="message"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Any specific concerns or requests..."
          rows={3}
        />
      </div>

      <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={submitting}>
        {submitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          "Confirm Appointment"
        )}
      </Button>
    </form>
  );
}
