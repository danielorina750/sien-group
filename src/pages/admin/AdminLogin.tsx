import { FormEvent, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAdminAuth, ADMIN_DEMO_CREDENTIALS } from "@/admin/AdminAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Lock } from "lucide-react";

const AdminLogin = () => {
  const { isAuthed, login } = useAdminAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (isAuthed) return <Navigate to="/admin" replace />;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const ok = login(email, password);
    setSubmitting(false);
    if (ok) {
      toast.success("Welcome back");
      navigate("/admin");
    } else {
      toast.error("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="font-heading text-3xl font-semibold tracking-tight text-foreground">
            SIEN
          </div>
          <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mt-1">
            Admin Panel
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-md bg-foreground text-background flex items-center justify-center">
              <Lock className="h-4 w-4" />
            </div>
            <div>
              <h1 className="font-heading text-xl font-semibold text-foreground">Sign in</h1>
              <p className="text-xs text-muted-foreground">Restricted access</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>
            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? "Signing in…" : "Sign in"}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-border text-xs text-muted-foreground space-y-1">
            <p className="font-medium text-foreground">Demo credentials</p>
            <p>Email: {ADMIN_DEMO_CREDENTIALS.email}</p>
            <p>Password: {ADMIN_DEMO_CREDENTIALS.password}</p>
            <p className="pt-2 italic">Wire to real auth when connecting the database.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
