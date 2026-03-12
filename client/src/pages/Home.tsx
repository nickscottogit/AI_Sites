import { Link } from "wouter";
import { motion } from "framer-motion";
import { Shell } from "@/components/layout/Shell";
import { CATEGORY_LABELS } from "@shared/schema";
import { 
  ArrowRight, 
  Receipt, 
  FileText, 
  AlertTriangle, 
  HeartHandshake, 
  Utensils,
  Search,
  MessageSquareText,
  CheckCircle2
} from "lucide-react";

export default function Home() {
  const categories = [
    {
      id: "bills-payments",
      title: CATEGORY_LABELS["bills-payments"],
      icon: Receipt,
      description: "Need help paying a city bill or figuring out where to start? We'll point you to the right payment option and next step.",
      color: "bg-blue-500/10 text-blue-600",
      borderColor: "border-blue-200"
    },
    {
      id: "permits-forms",
      title: CATEGORY_LABELS["permits-forms"],
      icon: FileText,
      description: "Not sure which form or permit you need? Start here to find the right path without digging through multiple pages.",
      color: "bg-indigo-500/10 text-indigo-600",
      borderColor: "border-indigo-200"
    },
    {
      id: "report-issue",
      title: CATEGORY_LABELS["report-issue"],
      icon: AlertTriangle,
      description: "Need to report a concern, property issue, or local problem? We'll help you get it to the right place.",
      color: "bg-amber-500/10 text-amber-600",
      borderColor: "border-amber-200"
    },
    {
      id: "senior-services",
      title: CATEGORY_LABELS["senior-services"],
      icon: HeartHandshake,
      description: "Looking for senior support, transportation, meals, or related services? Start here for simple guidance.",
      color: "bg-emerald-500/10 text-emerald-600",
      borderColor: "border-emerald-200"
    },
    {
      id: "food-basic-help",
      title: CATEGORY_LABELS["food-basic-help"],
      icon: Utensils,
      description: "Need help finding meals, community support, or essential local resources? We'll help you find the next best step.",
      color: "bg-rose-500/10 text-rose-600",
      borderColor: "border-rose-200"
    }
  ];

  return (
    <Shell>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background pt-20 pb-28 md:pt-32 md:pb-40">
        {/* Abstract background shapes */}
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 opacity-20 pointer-events-none">
          <div className="w-[600px] h-[600px] rounded-full bg-primary/30 blur-3xl" />
        </div>
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 opacity-20 pointer-events-none">
          <div className="w-[500px] h-[500px] rounded-full bg-accent/40 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background border border-primary/20 text-primary text-sm font-semibold mb-8 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              For Cambridge, MD Residents
            </div>
            
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold text-foreground tracking-tight mb-6">
              One place to find <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/70">
                help in Cambridge
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl mx-auto">
              Stop bouncing between city pages, service listings, and phone numbers. 
              Find the right next step for bills, permits, city issues, senior services, and everyday local help.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                href="/get-help" 
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-primary text-primary-foreground font-semibold text-lg shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                Get Help Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="/services" 
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-card border-2 border-border text-foreground font-semibold text-lg hover:border-primary/30 hover:bg-muted/50 transition-all duration-300 flex items-center justify-center"
              >
                Browse Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-card border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">How this helps</h2>
            <p className="text-muted-foreground text-lg">We've simplified the process of finding local resources into three easy steps.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-primary/10 via-primary/30 to-primary/10" />

            {[
              {
                icon: Search,
                title: "1. Choose the kind of help",
                desc: "Select what you need assistance with from our simple categories."
              },
              {
                icon: MessageSquareText,
                title: "2. Answer simple questions",
                desc: "Tell us a bit about your situation through our guided, easy-to-use form."
              },
              {
                icon: CheckCircle2,
                title: "3. Get the right next step",
                desc: "We'll review your request and point you directly to the correct contact or resource."
              }
            ].map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="relative bg-background border border-border/50 rounded-3xl p-8 text-center shadow-lg shadow-black/5 hover:shadow-xl hover:border-primary/20 transition-all duration-300"
              >
                <div className="w-20 h-20 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary rotate-3 group-hover:rotate-6 transition-transform">
                  <step.icon className="w-10 h-10 -rotate-3" />
                </div>
                <h3 className="font-display font-bold text-xl text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">Common Requests</h2>
              <p className="text-muted-foreground text-lg">Browse our most frequently requested service categories to find immediate answers.</p>
            </div>
            <Link href="/services" className="text-primary font-semibold hover:underline inline-flex items-center gap-1">
              View all directory entries <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, i) => (
              <Link 
                key={cat.id} 
                href={`/services/${cat.id}`}
                className={`group block bg-card rounded-3xl p-8 border ${cat.borderColor} shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer`}
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${cat.color} transition-transform group-hover:scale-110`}>
                  <cat.icon className="w-7 h-7" />
                </div>
                <h3 className="font-display font-bold text-xl text-foreground mb-3 group-hover:text-primary transition-colors">{cat.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {cat.description}
                </p>
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Explore category <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
            
            {/* Call to action card filling the 6th slot */}
            <div className="bg-gradient-to-br from-primary to-primary/80 rounded-3xl p-8 text-primary-foreground shadow-lg flex flex-col justify-center">
              <h3 className="font-display font-bold text-2xl mb-4">Not sure where to start?</h3>
              <p className="text-primary-foreground/90 mb-8">
                Don't worry about finding the right category. Just tell us what you need help with and we'll figure it out.
              </p>
              <Link 
                href="/get-help" 
                className="inline-flex items-center justify-center gap-2 bg-white text-primary px-6 py-3 rounded-xl font-bold hover:bg-primary-foreground transition-colors"
              >
                Start Guided Form
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
