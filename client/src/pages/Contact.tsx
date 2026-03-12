import { Shell } from "@/components/layout/Shell";
import { Mail, MapPin, ExternalLink } from "lucide-react";
import { Link } from "wouter";

export default function Contact() {
  return (
    <Shell>
      <div className="flex-1 flex flex-col items-center justify-center py-20 px-4">
        <div className="max-w-2xl w-full">
          <div className="text-center mb-12">
            <h1 className="font-display text-4xl font-bold text-foreground mb-4">Contact Us</h1>
            <p className="text-lg text-muted-foreground">
              Cambridge Help Desk is a local resident initiative designed to make finding help easier.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="bg-card border border-border p-8 rounded-3xl text-center shadow-sm">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg mb-2">Email Us</h3>
              <p className="text-muted-foreground mb-4">For general questions about this platform.</p>
              <a href="mailto:help@cambridgehelpdesk.org" className="text-primary font-semibold hover:underline">
                help@cambridgehelpdesk.org
              </a>
            </div>
            
            <div className="bg-card border border-border p-8 rounded-3xl text-center shadow-sm">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg mb-2">Location</h3>
              <p className="text-muted-foreground mb-4">Serving residents of Cambridge, MD.</p>
              <span className="font-semibold text-foreground">Cambridge, Maryland 21613</span>
            </div>
          </div>

          <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-6 mb-8 text-center">
            <h3 className="font-bold text-amber-700 mb-2">Important Notice</h3>
            <p className="text-amber-700/80 text-sm">
              This platform is not managed by the City of Cambridge official government. 
              If you have an emergency, please dial 911. For official city business, visit the city website.
            </p>
          </div>

          <div className="text-center">
            <Link 
              href="/get-help"
              className="inline-flex px-8 py-4 rounded-xl bg-primary text-primary-foreground font-bold shadow-md hover:-translate-y-0.5 transition-transform"
            >
              Need help finding a service? Start here
            </Link>
          </div>
        </div>
      </div>
    </Shell>
  );
}
