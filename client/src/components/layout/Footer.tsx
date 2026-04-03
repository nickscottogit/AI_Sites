import { Link } from "wouter";
import { Mail, MapPin, Bug, Trophy, Sparkles, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);

  const mutation = useMutation({
    mutationFn: async (data: { email: string }) => {
      const res = await apiRequest("POST", "/api/newsletter/subscribe", data);
      return res.json();
    },
    onSuccess: () => {
      setSuccess(true);
      setEmail("");
      setTimeout(() => setSuccess(false), 4000);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      mutation.mutate({ email: email.trim() });
    }
  };

  return (
    <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-emerald-50 dark:from-primary/20 dark:via-primary/10 dark:to-emerald-950/20 border border-primary/20 dark:border-primary/30 rounded-xl p-5 shadow-sm">
      <div className="flex items-start gap-2 mb-3">
        <Sparkles className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="font-display font-bold text-sm text-foreground">No Fluff. Local. Happy. News.</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Get the good stuff from Cambridge 🎉</p>
        </div>
      </div>
      {success ? (
        <div className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-50 dark:bg-emerald-950/30 rounded-lg px-3 py-2.5">
          <CheckCircle2 className="w-4 h-4" />
          Welcome! Check your inbox 📧
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="flex-1 px-3 py-2.5 rounded-lg border border-primary/20 bg-white dark:bg-slate-900 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 placeholder-muted-foreground"
            data-testid="input-newsletter-email"
          />
          <button
            type="submit"
            disabled={mutation.isPending || !email.trim()}
            className="px-4 py-2.5 rounded-lg bg-gradient-to-r from-primary to-primary/80 text-primary-foreground text-sm font-bold hover:from-primary/95 hover:to-primary/75 disabled:opacity-50 transition-all shadow-sm hover:shadow-md"
            data-testid="button-subscribe-newsletter"
          >
            {mutation.isPending ? "..." : "Join"}
          </button>
        </form>
      )}
      {mutation.isError && (
        <p className="text-xs text-red-600 dark:text-red-400 mt-2.5 font-medium">
          {mutation.error instanceof Error ? mutation.error.message : "Error subscribing"}
        </p>
      )}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row gap-12 md:gap-8 justify-between">
          <div className="max-w-md">
            <Link href="/" className="flex items-center gap-2.5 inline-flex mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <svg viewBox="0 0 32 32" fill="none" className="h-5 w-5">
                  <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="2" />
                  <circle cx="16" cy="16" r="10.5" stroke="currentColor" strokeWidth="0.8" opacity="0.4" />
                  <circle cx="16" cy="16" r="4" stroke="currentColor" strokeWidth="1.8" />
                  <circle cx="16" cy="16" r="1.5" fill="currentColor" opacity="0.5" />
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
                    const rad = (angle * Math.PI) / 180;
                    const ix = 16 + Math.cos(rad) * 4;
                    const iy = 16 + Math.sin(rad) * 4;
                    const ox = 16 + Math.cos(rad) * 12;
                    const oy = 16 + Math.sin(rad) * 12;
                    const kx = 16 + Math.cos(rad) * 13.8;
                    const ky = 16 + Math.sin(rad) * 13.8;
                    return (
                      <g key={angle}>
                        <line x1={ix} y1={iy} x2={ox} y2={oy} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        <circle cx={kx} cy={ky} r="1.6" fill="currentColor" opacity="0.7" />
                      </g>
                    );
                  })}
                </svg>
              </div>
              <span className="font-display font-bold text-xl text-foreground">Cambridge Connect</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Access your city, all in one place. Whether you need to pay a bill, find out what's happening, or connect with local support, we're here to help.
            </p>
            <div className="flex flex-col gap-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span>help@cambridgeconnect.org</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Cambridge, MD</span>
              </div>
            </div>
            <NewsletterSignup />
            <div className="mt-4 p-3 bg-muted rounded-lg text-sm text-muted-foreground font-medium">
              This is a local help guide, not an official city government website.
            </div>
          </div>
          
          <div className="min-w-[140px]">
            <p className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">Navigate</p>
            <ul className="flex flex-col gap-2.5">
              <li><Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/services" className="text-sm text-muted-foreground hover:text-primary transition-colors">Services</Link></li>
              <li><Link href="/calendar" className="text-sm text-muted-foreground hover:text-primary transition-colors">Events</Link></li>
              <li><Link href="/deals" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="footer-deals">Deals & Alerts</Link></li>
              <li><Link href="/get-help" className="text-sm text-muted-foreground hover:text-primary transition-colors">Get Help</Link></li>
              <li><Link href="/status" className="text-sm text-muted-foreground hover:text-primary transition-colors">Track Request</Link></li>
              <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="min-w-[160px]">
            <p className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">Contribute</p>
            <ul className="flex flex-col gap-2.5">
              <li>
                <Link href="/report-bug" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-emerald-600 transition-colors" data-testid="footer-report-bug">
                  <Bug className="w-3.5 h-3.5" />
                  Report a Bug
                </Link>
              </li>
              <li>
                <Link href="/bug-leaderboard" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-amber-600 transition-colors" data-testid="footer-bug-leaderboard">
                  <Trophy className="w-3.5 h-3.5" />
                  Bug Leaderboard
                </Link>
              </li>
              <li>
                <Link href="/submit-business" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Submit a Business
                </Link>
              </li>
              <li>
                <Link href="/survey" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Community Survey
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-sm text-muted-foreground/60 hover:text-muted-foreground transition-colors">
                  Admin
                </Link>
              </li>
            </ul>
            <div className="mt-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
              <p className="text-xs text-emerald-700 dark:text-emerald-300 font-medium leading-relaxed">
                Found something off? Help us fix it and earn points. Every report makes Cambridge Connect better for everyone.
              </p>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground md:text-left text-center">
            © {new Date().getFullYear()} Cambridge Connect. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
