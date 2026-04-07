import { Lock, LogOut, Calendar, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getAppointments, type Appointment } from "@/data/hospital";
import { useState } from "react";

const AdminPanel = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur-md">
        <div className="container flex h-14 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <span className="text-xs font-bold text-primary-foreground">M+</span>
            </div>
            <span className="font-semibold text-foreground">Admin Panel</span>
          </div>
          <Button variant="outline" size="sm" >
            <LogOut className="mr-2 h-4 w-4" /> Sign Out
          </Button>
        </div>
      </header>

      <main className="container py-8">
        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-8">
          <div className="rounded-xl border border-border bg-card p-5 shadow-card">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
                <Calendar className="h-5 w-5 text-accent-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground tabular-nums">{appointments.length}</p>
                <p className="body-sm text-muted-foreground">Total Appointments</p>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-5 shadow-card">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
                <Users className="h-5 w-5 text-accent-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground tabular-nums">
                  {new Set(appointments.map((a) => a.phone)).size}
                </p>
                <p className="body-sm text-muted-foreground">Unique Patients</p>
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
          <div className="p-5 border-b border-border">
            <h2 className="font-semibold text-foreground">Appointment Submissions</h2>
          </div>

          {appointments.length === 0 ? (
            <div className="p-12 text-center">
              <p className="body-text text-muted-foreground">No appointments yet.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-surface-alt">
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Patient</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Phone</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Department</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Doctor</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Date</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Time</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Submitted</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {appointments.map((a) => (
                    <tr key={a.id} className="hover:bg-muted/50 transition-colors">
                      <td className="px-4 py-3 font-medium text-foreground whitespace-nowrap">{a.patientName}</td>
                      <td className="px-4 py-3 text-muted-foreground whitespace-nowrap tabular-nums">{a.phone}</td>
                      <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">{a.department}</td>
                      <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">{a.doctor || "—"}</td>
                      <td className="px-4 py-3 text-muted-foreground whitespace-nowrap tabular-nums">{a.date}</td>
                      <td className="px-4 py-3 text-muted-foreground whitespace-nowrap tabular-nums">{a.time}</td>
                      <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                        {new Date(a.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default AdminPanel
