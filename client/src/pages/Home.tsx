import { Link } from "wouter";
import { Shell } from "@/components/layout/Shell";
import { CATEGORY_LABELS } from "@shared/schema";
import { 
  Receipt, 
  FileText, 
  AlertTriangle, 
  Heart, 
  ShoppingBag,
  Search,
  ClipboardList,
  PhoneCall
} from "lucide-react";

export default function Home() {
  const categories = [
    {
      id: "bills-payments",
      title: CATEGORY_LABELS["bills-payments"],
      icon: Receipt,
      description: "Help paying a city bill or setting up a payment plan."
    },
    {
      id: "permits-forms",
      title: CATEGORY_LABELS["permits-forms"],
      icon: FileText,
      description: "Find the right permit or form for your project."
    },
    {
      id: "report-issue",
      title: CATEGORY_LABELS["report-issue"],
      icon: AlertTriangle,
      description: "Report a pothole, broken light, or other city problem."
    },
    {
      id: "senior-services",
      title: CATEGORY_LABELS["senior-services"],
      icon: Heart,
      description: "Meals, rides, and services for older adults."
    },
    {
      id: "food-basic-help",
      title: CATEGORY_LABELS["food-basic-help"],
      icon: ShoppingBag,
      description: "Food pantries, SNAP help, and community resources."
    }
  ];

  return (
    <Shell>
      {/* Hero Section */}
      <section className="bg-background pt-16 pb-20 md:pt-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block px-4 py-2 bg-muted text-muted-foreground text-sm rounded-lg border border-border mb-8">
            A local help guide for Cambridge, MD residents — not an official city website
          </div>
          
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            One place to find help in Cambridge
          </h1>
          
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-10">
            Stop bouncing between websites, forms, and phone numbers. Find the right next step for bills, permits, city issues, senior services, and everyday local help — all in one place.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/get-help" 
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-lg"
            >
              Get Help
            </Link>
            <Link 
              href="/services" 
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-card border-2 border-border text-foreground font-semibold text-lg"
            >
              Browse Services
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-muted/40 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-2xl font-bold text-foreground mb-2">How it works</h2>
            <p className="text-muted-foreground text-lg">Three steps. No runaround.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card border border-border rounded-xl p-8">
              <div className="text-4xl font-bold text-primary/20 mb-2">1</div>
              <Search className="w-10 h-10 text-primary mb-4" />
              <h3 className="font-display font-bold text-xl text-foreground mb-2">Choose what you need help with</h3>
              <p className="text-muted-foreground text-base leading-relaxed">
                Pick the category that matches your situation.
              </p>
            </div>
            
            <div className="bg-card border border-border rounded-xl p-8">
              <div className="text-4xl font-bold text-primary/20 mb-2">2</div>
              <ClipboardList className="w-10 h-10 text-primary mb-4" />
              <h3 className="font-display font-bold text-xl text-foreground mb-2">Answer a few simple questions</h3>
              <p className="text-muted-foreground text-base leading-relaxed">
                Fill out a short form. It takes about 2 minutes.
              </p>
            </div>
            
            <div className="bg-card border border-border rounded-xl p-8">
              <div className="text-4xl font-bold text-primary/20 mb-2">3</div>
              <PhoneCall className="w-10 h-10 text-primary mb-4" />
              <h3 className="font-display font-bold text-xl text-foreground mb-2">We'll connect you to the right place</h3>
              <p className="text-muted-foreground text-base leading-relaxed">
                We'll send you the right contact, link, or next step.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center sm:text-left">
            <h2 className="font-display text-2xl font-bold text-foreground mb-2">What do you need help with?</h2>
            <p className="text-muted-foreground text-lg">Choose a category below or use the Get Help form for any situation.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {categories.map((cat) => (
              <Link 
                key={cat.id} 
                href={`/services/${cat.id}`}
                className="block bg-card border border-border rounded-xl p-7"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-5">
                  <cat.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-xl text-foreground mb-3">{cat.title}</h3>
                <p className="text-muted-foreground text-base leading-relaxed mb-5">
                  {cat.description}
                </p>
                <div className="text-primary font-semibold text-base">
                  Learn more →
                </div>
              </Link>
            ))}
          </div>

          <div className="w-full bg-primary/5 border border-primary/20 rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="font-bold text-foreground text-base sm:text-lg">Not sure where to start? </span>
              <span className="text-muted-foreground text-base sm:text-lg">Just fill out our short form and we'll figure out the right next step for you.</span>
            </div>
            <Link 
              href="/get-help" 
              className="shrink-0 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold text-base text-center w-full sm:w-auto"
            >
              Get Help
            </Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}
