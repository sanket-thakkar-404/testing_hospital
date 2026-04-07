import { useState } from "react";
import { LayoutDashboard, CalendarDays, MessageSquareText, Star, LogOut, Menu, X, ShieldCheck } from "lucide-react";
import DashboardView from "./views/DashboardView";
import AppointmentsView from "./views/AppointmentsView";
import EnquiriesView from "./views/EnquiriesView";
import FeedbackView from "./views/FeedbackView";

type Tab = "dashboard" | "appointments" | "enquiries" | "feedback";

interface AdminLayoutProps {
  onLogout: () => void;
}

const AdminLayout = ({ onLogout }: AdminLayoutProps) => {
  const [activeTab, setActiveTab] = useState<Tab>("enquiries"); // Default to enquiries as per request
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardView />;
      case "appointments":
        return <AppointmentsView />;
      case "enquiries":
        return <EnquiriesView />;
      case "feedback":
        return <FeedbackView />;
      default:
        return <DashboardView />;
    }
  };

  const navItems = [
    { id: "appointments", label: "Appointments", icon: CalendarDays },
    { id: "enquiries", label: "Enquiries", icon: MessageSquareText },
    { id: "feedback", label: "Feedback", icon: Star },
  ];

  const handleTabChange = (tabId: Tab) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false); // Close mobile menu on select
  };

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      
      {/* Mobile Top Bar */}
      <div className="md:hidden flex items-center justify-between p-4 bg-primary text-primary-foreground border-b border-border">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-6 w-6" />
          <span className="font-semibold text-lg font-serif">Admin Panel</span>
        </div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-1">
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <div className={`${mobileMenuOpen ? 'flex' : 'hidden'} md:flex flex-col w-full md:w-64 bg-[#102e42] text-white border-r border-[#696f57] md:min-h-screen z-40 absolute md:static top-[65px] bottom-0 left-0`}>
        {/* Logo Area (Desktop) */}
        <div className="hidden md:flex p-6 border-b border-[#696f57] items-center gap-3">
          <div>
            <h1 className="text-xl font-serif tracking-wide text-[#f5f5f0]">Admin Panel</h1>
            <p className="text-xs uppercase tracking-widest text-[#dcded6] mt-1">Global Star hospital</p>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 py-6 flex flex-col gap-1 px-3">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleTabChange(item.id as Tab)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-md transition-colors text-sm font-medium ${
                activeTab === item.id
                  ? "bg-white text-black shadow-sm"
                  : "text-[#dcded6] hover:bg-primary/50 hover:text-white"
              }`}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </button>
          ))}
        </div>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-[#696f57] space-y-1">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-md text-[#dcded6] hover:bg-[#696f57]/50 hover:text-white transition-colors text-sm font-medium"
          >
            <LogOut className="h-5 w-5" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 bg-background overflow-hidden relative flex flex-col h-[calc(100vh-65px)] md:h-screen">
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {renderContent()}
        </div>
      </main>

    </div>
  );
};

export default AdminLayout;
