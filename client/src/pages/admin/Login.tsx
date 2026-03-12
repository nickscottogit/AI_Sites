import { useState } from "react";
import { useLocation } from "wouter";
import { useAdminLogin } from "@/hooks/use-admin";
import { Landmark, Loader2 } from "lucide-react";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [, setLocation] = useLocation();
  const { mutate, isPending, error } = useAdminLogin();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate({ password }, {
      onSuccess: () => {
        setLocation("/admin/dashboard");
      }
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md bg-card border border-border rounded-3xl p-8 md:p-10 shadow-xl shadow-black/5">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center">
            <Landmark className="w-8 h-8" />
          </div>
        </div>
        <div className="text-center mb-8">
          <h1 className="font-display text-2xl font-bold text-foreground mb-2">Admin Access</h1>
          <p className="text-muted-foreground text-sm">Enter the password to access the dashboard.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input 
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Admin Password"
              className="w-full p-4 text-center rounded-xl border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all font-mono"
            />
            {error && (
              <p className="text-destructive text-sm font-medium mt-2 text-center">{error.message}</p>
            )}
          </div>
          <button 
            type="submit"
            disabled={isPending || !password}
            className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-bold shadow-md hover:shadow-lg disabled:opacity-50 transition-all flex justify-center items-center"
          >
            {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : "Secure Login"}
          </button>
        </form>
        
        <div className="mt-8 text-center">
          <button onClick={() => setLocation("/")} className="text-sm text-muted-foreground hover:text-foreground">
            &larr; Back to public site
          </button>
        </div>
      </div>
    </div>
  );
}
