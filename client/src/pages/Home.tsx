import { Link } from "wouter";
import { Shell } from "@/components/layout/Shell";
import { CATEGORY_LABELS } from "@shared/schema";
import { 
  Search,
  Compass,
  ArrowRight,
  MapPin,
  Anchor,
  Waves,
  Receipt,
  FileText,
  AlertTriangle,
  Heart,
  ShoppingBag,
  Bug,
  Trophy,
  Zap,
  Users,
  CalendarDays,
  Tag,
  Store,
  ClipboardCheck,
  MessageSquareHeart,
  Sparkles,
} from "lucide-react";
import lighthouseImg from "@assets/cambridge-lighthouse-hero.png";

function WaveSVG({ className, delay = "0s", duration = "8s", opacity = 0.5 }: { className?: string; delay?: string; duration?: string; opacity?: number }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      style={{ opacity }}
    >
      <path
        d="M0,60 C240,100 480,20 720,60 C960,100 1200,20 1440,60 L1440,120 L0,120 Z"
        fill="currentColor"
      >
        <animate
          attributeName="d"
          values="
            M0,60 C240,100 480,20 720,60 C960,100 1200,20 1440,60 L1440,120 L0,120 Z;
            M0,70 C240,30 480,90 720,50 C960,10 1200,80 1440,50 L1440,120 L0,120 Z;
            M0,50 C240,80 480,40 720,70 C960,30 1200,90 1440,60 L1440,120 L0,120 Z;
            M0,60 C240,100 480,20 720,60 C960,100 1200,20 1440,60 L1440,120 L0,120 Z
          "
          dur={duration}
          begin={delay}
          repeatCount="indefinite"
        />
      </path>
    </svg>
  );
}

function AnimatedWaves() {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-32 overflow-hidden pointer-events-none">
      <WaveSVG
        className="absolute bottom-0 w-full h-28 text-primary/20"
        delay="0s"
        duration="7s"
        opacity={0.4}
      />
      <WaveSVG
        className="absolute bottom-0 w-full h-24 text-primary/30"
        delay="1s"
        duration="9s"
        opacity={0.5}
      />
      <WaveSVG
        className="absolute bottom-0 w-full h-20 text-background"
        delay="0.5s"
        duration="6s"
        opacity={1}
      />
    </div>
  );
}

function FloatingParticle({ className }: { className?: string }) {
  return (
    <div className={`absolute rounded-full bg-white/10 pointer-events-none ${className}`} />
  );
}

export default function Home() {
  const serviceCategories = [
    { id: "bills-payments", title: CATEGORY_LABELS["bills-payments"], icon: Receipt, desc: "Help paying a city bill or setting up a payment plan." },
    { id: "permits-forms", title: CATEGORY_LABELS["permits-forms"], icon: FileText, desc: "Find the right permit or form for your project." },
    { id: "report-issue", title: CATEGORY_LABELS["report-issue"], icon: AlertTriangle, desc: "Report a pothole, broken light, or other city problem." },
    { id: "senior-services", title: CATEGORY_LABELS["senior-services"], icon: Heart, desc: "Meals, rides, and services for older adults." },
    { id: "food-basic-help", title: CATEGORY_LABELS["food-basic-help"], icon: ShoppingBag, desc: "Food pantries, SNAP help, and community resources." },
  ];

  return (
    <Shell>
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={lighthouseImg}
            alt="Cambridge Maryland waterfront at sunset"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628]/80 via-[#0a1628]/60 to-[#0a1628]/90" />
        </div>

        <FloatingParticle className="w-2 h-2 top-[20%] left-[10%] animate-float-slow" />
        <FloatingParticle className="w-3 h-3 top-[30%] right-[15%] animate-float-medium" />
        <FloatingParticle className="w-1.5 h-1.5 top-[60%] left-[25%] animate-float-fast" />
        <FloatingParticle className="w-2.5 h-2.5 top-[15%] right-[30%] animate-float-slow" />
        <FloatingParticle className="w-2 h-2 top-[50%] left-[60%] animate-float-medium" />

        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center py-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md text-white/90 text-sm rounded-full border border-white/20 mb-8 animate-fade-in-down">
            <MapPin className="w-4 h-4" />
            <span>A local help guide for Cambridge, MD residents</span>
          </div>

          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in-up" data-testid="hero-heading">
            Your Neighbor on
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-400">
              the Choptank
            </span>
          </h1>

          <p className="text-lg md:text-xl text-white/80 leading-relaxed max-w-2xl mx-auto mb-10 opacity-0 animate-fade-in-up-delay">
            Stop bouncing between websites and phone numbers. Find the right next step for bills, permits, food, health, education, and everyday local help — all in one place.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-in-up-delay-2">
            <Link
              href="/get-help"
              className="group w-full sm:w-auto px-8 py-4 rounded-xl bg-white text-[#1a3a5c] font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 hover:bg-white/90 hover:scale-105 hover:shadow-xl hover:shadow-white/10"
              data-testid="hero-get-help"
            >
              Get Help
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/services"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 hover:bg-white/20 hover:scale-105"
              data-testid="hero-browse-services"
            >
              <Compass className="w-5 h-5" />
              Browse Services
            </Link>
          </div>
        </div>

        <AnimatedWaves />
      </section>

      <section className="py-20 bg-background relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 text-primary font-semibold text-sm uppercase tracking-wider mb-3">
              <Sparkles className="w-4 h-4" />
              Everything in One Place
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
              What You Can Do Here
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Cambridge Help Desk puts local resources, events, deals, and community tools all under one roof. Here's what's waiting for you.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: Search,
                title: "Find Local Services",
                desc: "Browse real contacts, links, and resources for bills, permits, food, senior services, and more.",
                href: "/services",
                color: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
                borderHover: "hover:border-blue-300 dark:hover:border-blue-700",
              },
              {
                icon: CalendarDays,
                title: "Community Events",
                desc: "See what's happening in Cambridge — city meetings, farmers markets, library programs, and park activities.",
                href: "/calendar",
                color: "bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400",
                borderHover: "hover:border-violet-300 dark:hover:border-violet-700",
              },
              {
                icon: Tag,
                title: "Deals & Promotions",
                desc: "Subscribe to local deal alerts from restaurants, shops, and service providers. Pick your categories.",
                href: "/deals",
                color: "bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400",
                borderHover: "hover:border-amber-300 dark:hover:border-amber-700",
              },
              {
                icon: ClipboardCheck,
                title: "Request Help & Track It",
                desc: "Submit a help request and track its progress. We'll point you to the right person or resource.",
                href: "/get-help",
                color: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400",
                borderHover: "hover:border-emerald-300 dark:hover:border-emerald-700",
              },
              {
                icon: Store,
                title: "Submit Your Business",
                desc: "Own a local business? Add it to our directory so Cambridge residents can find you.",
                href: "/submit-business",
                color: "bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400",
                borderHover: "hover:border-rose-300 dark:hover:border-rose-700",
              },
              {
                icon: MessageSquareHeart,
                title: "Shape Your Community",
                desc: "Take our quick survey and tell us what Cambridge needs most. Your voice drives what comes next.",
                href: "/survey",
                color: "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400",
                borderHover: "hover:border-orange-300 dark:hover:border-orange-700",
              },
            ].map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className={`group relative bg-card border border-border rounded-2xl p-7 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${item.borderHover} overflow-hidden`}
                data-testid={`feature-card-${item.href.replace("/", "")}`}
              >
                <div className="absolute top-0 right-0 w-28 h-28 bg-primary/[0.03] rounded-full -translate-y-1/2 translate-x-1/2 transition-transform duration-500 group-hover:scale-150" />
                <div className="relative">
                  <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-3">{item.desc}</p>
                  <div className="flex items-center gap-1.5 text-primary font-semibold text-sm transition-all duration-300 group-hover:gap-2.5">
                    Explore <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 text-primary font-semibold text-sm uppercase tracking-wider mb-3">
              <Waves className="w-4 h-4" />
              Popular Services
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
              What do you need help with?
            </h2>
            <p className="text-muted-foreground text-lg">Choose a category below or use the Get Help form for any situation.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {serviceCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/services/${cat.id}`}
                className="group relative bg-card border border-border rounded-2xl p-8 transition-all duration-300 hover:shadow-lg hover:border-primary/30 hover:-translate-y-1 overflow-hidden"
                data-testid={`service-card-${cat.id}`}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 transition-transform duration-500 group-hover:scale-150" />
                <div className="relative">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5 transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                    <cat.icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-foreground mb-2">{cat.title}</h3>
                  <p className="text-muted-foreground text-base leading-relaxed mb-4">{cat.desc}</p>
                  <div className="flex items-center gap-1 text-primary font-semibold text-sm transition-all duration-300 group-hover:gap-2">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
              data-testid="link-browse-all-services"
            >
              <Compass className="w-5 h-5" />
              Browse all services and topics
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14 bg-background">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-orange-200 p-8 md:p-10 flex flex-col md:flex-row items-center gap-6">
            <div className="text-5xl md:text-6xl shrink-0">🏙️</div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
                What do <em>you</em> want in Cambridge?
              </h2>
              <p className="text-muted-foreground text-base mb-5">
                Take our 60-second survey and help shape what comes next for our community. No account, no spam — just your voice.
              </p>
              <Link
                href="/survey"
                data-testid="link-take-survey"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-500 text-white font-bold text-base hover:bg-orange-600 transition-colors"
              >
                Take the Survey <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-background">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 border-2 border-emerald-200 dark:border-emerald-800 p-8 md:p-10">
            <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-200/30 dark:bg-emerald-800/20 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-teal-200/30 dark:bg-teal-800/20 rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="relative flex flex-col md:flex-row items-center gap-6">
              <div className="flex items-center gap-3 shrink-0">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
                  <Bug className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div className="w-16 h-16 rounded-2xl bg-amber-500/10 flex items-center justify-center">
                  <Trophy className="w-8 h-8 text-amber-600 dark:text-amber-400" />
                </div>
              </div>

              <div className="flex-1 text-center md:text-left">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider mb-3">
                  <Users className="w-3 h-3" />
                  Community Contributors
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
                  Help us make this site better
                </h2>
                <p className="text-muted-foreground text-base mb-5">
                  Found a broken link, a typo, or something confusing? Report it and earn points on our Bug Hunters leaderboard. Every report helps the whole community.
                </p>
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <Link
                    href="/report-bug"
                    data-testid="link-report-bug"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white font-bold text-base hover:bg-emerald-700 transition-colors"
                  >
                    <Zap className="w-4 h-4" />
                    Report a Bug
                  </Link>
                  <Link
                    href="/bug-leaderboard"
                    data-testid="link-bug-leaderboard"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300 font-bold text-base hover:bg-emerald-100 dark:hover:bg-emerald-900/30 transition-colors"
                  >
                    <Trophy className="w-4 h-4" />
                    View Leaderboard
                  </Link>
                </div>
              </div>
            </div>

            <div className="relative mt-6 pt-5 border-t border-emerald-200/60 dark:border-emerald-800/60 grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-emerald-600 dark:text-emerald-400 font-bold text-lg">+10 pts</p>
                <p className="text-xs text-muted-foreground">minor bugs</p>
              </div>
              <div>
                <p className="text-emerald-600 dark:text-emerald-400 font-bold text-lg">+15 pts</p>
                <p className="text-xs text-muted-foreground">broken features</p>
              </div>
              <div>
                <p className="text-emerald-600 dark:text-emerald-400 font-bold text-lg">+25 pts</p>
                <p className="text-xs text-muted-foreground">critical issues</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a3a5c] to-[#0d2137]" />
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <Anchor className="w-10 h-10 text-sky-300 mx-auto mb-6" />
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Not sure where to start?
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
            Just tell us what's going on. Fill out a short form and we'll figure out the right next step for you — no stress, no confusion.
          </p>
          <Link
            href="/get-help"
            className="group inline-flex items-center gap-2 px-10 py-4 rounded-xl bg-white text-[#1a3a5c] font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-black/20"
            data-testid="cta-get-help"
          >
            Get Help Now
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-muted-foreground text-sm mb-2">
            Cambridge Help Desk is a community resource guide. It is <strong>not</strong> an official City of Cambridge or Dorchester County website.
          </p>
          <p className="text-muted-foreground/60 text-xs">
            Information is provided as a convenience and may not always be current. Always verify with official sources.
          </p>
        </div>
      </section>
    </Shell>
  );
}
