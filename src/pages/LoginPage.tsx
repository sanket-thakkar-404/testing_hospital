import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lock } from "lucide-react";
import AdminLayout from "./admin/AdminLayout";

const ADMIN_USER = "admin";
const ADMIN_PASS = "globalStar2024";

export default function Login() {
  const [authenticated, setAuthenticated] = useState(false);
  const [formdata, setFormData] = useState({
    email: "",
    password: "",
  })
  const [loginError, setLoginError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (formdata.email === ADMIN_USER && formdata.password === ADMIN_PASS) {
      setAuthenticated(true);
      setLoginError("");
    } else {
      setLoginError("Invalid credentials");
    }
  };

  const handleLogout = () => {
    setAuthenticated(false);
    setFormData({ email: "", password: "" });
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary">
              <Lock className="h-6 w-6 text-primary-foreground" />
            </div>
            <h1 className="heading-3 text-foreground mb-1">Admin Access</h1>
            <p className="body-sm text-muted-foreground">Sign in to view appointments</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4 rounded-xl border border-border bg-card p-6 shadow-card">
            <div className="space-y-1.5">
              <Label htmlFor="admin-user">Username</Label>
              <Input id="admin-user" value={formdata.email} type="text" name="email" onChange={handleChange} className="h-12" placeholder="Username" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="admin-pass">Password</Label>
              <Input id="admin-pass" type="password" name="password" value={formdata.password} className="h-12" placeholder="Password" onChange={handleChange} />
            </div>
            {loginError && <p className="text-sm text-destructive">{loginError}</p>}
            <Button type="submit" className="w-full h-12">Sign In</Button>
          </form>
        </div>
      </div>
    );
  }

  return <AdminLayout onLogout={handleLogout} />;
}
