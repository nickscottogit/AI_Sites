import { Link } from "wouter";
import { Landmark, Mail, MapPin } from "lucide-react";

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
          
          <div className="min-w-[200px]">
            <ul className="flex flex-col gap-3">
              <li><Link href="/" className="text-base text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/services" className="text-base text-muted-foreground hover:text-primary transition-colors">Browse Services</Link></li>
              <li><Link href="/get-help" className="text-base text-muted-foreground hover:text-primary transition-colors">Get Help Form</Link></li>
              <li><Link href="/status" className="text-base text-muted-foreground hover:text-primary transition-colors">Check Status</Link></li>
              <li><Link href="/contact" className="text-base text-muted-foreground hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link href="/admin" className="text-base text-muted-foreground hover:text-primary transition-colors">Admin Login</Link></li>
            </ul>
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
