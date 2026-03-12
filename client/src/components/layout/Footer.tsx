import { Link } from "wouter";
import { Landmark, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 inline-flex mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Landmark className="h-4 w-4" />
              </div>
              <span className="font-display font-bold text-xl text-foreground">Cambridge Help Desk</span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-sm mb-6 leading-relaxed">
              One place to find the right next step for local needs in Cambridge, Maryland.
              Stop bouncing between websites and find the help you need.
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              <Mail className="h-4 w-4 text-primary" />
              <span>help@cambridgehelpdesk.org</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary" />
              <span>Cambridge, MD</span>
            </div>
          </div>
          
          <div>
            <h3 className="font-display font-semibold text-foreground mb-4">Navigation</h3>
            <ul className="space-y-3">
              <li><Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/services" className="text-sm text-muted-foreground hover:text-primary transition-colors">Browse Services</Link></li>
              <li><Link href="/get-help" className="text-sm text-muted-foreground hover:text-primary transition-colors">Get Help Form</Link></li>
              <li><Link href="/status" className="text-sm text-muted-foreground hover:text-primary transition-colors">Check Status</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-display font-semibold text-foreground mb-4">Legal & Admin</h3>
            <ul className="space-y-3">
              <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link href="/admin" className="text-sm text-muted-foreground hover:text-primary transition-colors">Admin Login</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Cambridge Help Desk. All rights reserved.
          </p>
          <div className="bg-secondary/50 px-4 py-2 rounded-lg border border-border/50 text-xs text-muted-foreground font-medium flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            This is a local help guide, not an official city government website.
          </div>
        </div>
      </div>
    </footer>
  );
}
