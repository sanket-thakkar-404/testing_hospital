import { Calendar, Users, MessageSquare, Star } from "lucide-react";
import { dummyAppointments, dummyEnquiries, dummyFeedbacks } from "../../../data/dummyAdminData";

const DashboardView = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">Dashboard Overview</h2>
      
      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Calendar className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Appointments</p>
              <h3 className="text-2xl font-bold">{dummyAppointments.length}</h3>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <MessageSquare className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Enquiries</p>
              <h3 className="text-2xl font-bold">{dummyEnquiries.length}</h3>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Star className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Feedback Received</p>
              <h3 className="text-2xl font-bold">{dummyFeedbacks.length}</h3>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">New Patients</p>
              <h3 className="text-2xl font-bold">12</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="grid gap-6 md:grid-cols-1">
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Recent Appointments</h3>
          <div className="space-y-4">
            {dummyAppointments.slice(0, 3).map((app) => (
              <div key={app.id} className="flex justify-between items-center border-b pb-4 last:border-0 last:pb-0">
                <div>
                  <p className="font-medium">{app.patientName}</p>
                  <p className="text-sm text-muted-foreground">{app.department} - {app.doctor}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">{app.date}</p>
                  <p className="text-xs text-muted-foreground">{app.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Recent Enquiries</h3>
          <div className="space-y-4">
            {dummyEnquiries.slice(0, 3).map((enq) => (
              <div key={enq.id} className="flex justify-between items-center border-b pb-4 last:border-0 last:pb-0">
                <div>
                  <p className="font-medium">{enq.name}</p>
                  <p className="text-sm text-muted-foreground truncate w-48">{enq.message}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  enq.status === 'NEW' ? 'bg-primary/20 text-primary' :
                  enq.status === 'READ' ? 'bg-secondary/20 text-secondary' :
                  'bg-muted text-muted-foreground'
                }`}>
                  {enq.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
