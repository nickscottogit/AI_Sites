import { Link } from "wouter";
import { Landmark, Mail, MapPin, Bug, Trophy, Tag } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row gap-12 md:gap-8 justify-between">
          <div className="max-w-md">
            <Link href="/" className="flex items-center gap-2.5 inline-flex mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Landmark className="h-4 w-4" />
              </div>
              <span className="font-display font-bold text-xl text-foreground">Cambridge Help Desk</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              One place to find the right next step for local needs in Cambridge, Maryland.
              Stop bouncing between websites and find the help you need.
            </p>
            <div className="flex flex-col gap-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span>help@cambridgehelpdesk.org</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Cambridge, MD</span>
              </div>
            </div>
            <div className="mt-4 p-3 bg-muted rounded-lg text-sm text-muted-foreground font-medium">
              This is a local help guide, not an official city government website.
            </div>
          </div>
          
          <div className="min-w-[140px]">
            <p className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">Navigate</p>
            <ul className="flex flex-col gap-2.5">
              <li><Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/services" className="text-sm text-muted-foreground hover:text-primary transition-colors">Browse Services</Link></li>
              <li><Link href="/calendar" className="text-sm text-muted-foreground hover:text-primary transition-colors">Events Calendar</Link></li>
              <li>
                <Link href="/deals" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="footer-deals">
                  <Tag className="w-3.5 h-3.5" />
                  Deals & Alerts
                </Link>
              </li>
              <li><Link href="/get-help" className="text-sm text-muted-foreground hover:text-primary transition-colors">Get Help Form</Link></li>
              <li><Link href="/status" className="text-sm text-muted-foreground hover:text-primary transition-colors">Check Status</Link></li>
              <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link href="/admin" className="text-sm text-muted-foreground hover:text-primary transition-colors">Admin Login</Link></li>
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
                <Link href="/submit-business" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                  Submit a Business
                </Link>
              </li>
              <li>
                <Link href="/survey" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                  Take the Survey
                </Link>
              </li>
            </ul>
            <div className="mt-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
              <p className="text-xs text-emerald-700 dark:text-emerald-300 font-medium leading-relaxed">
                Found something off? Help us fix it and earn points. Every report makes Cambridge Help Desk better for everyone.
              </p>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground md:text-left text-center">
            © {new Date().getFullYear()} Cambridge Help Desk. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
