import { useRef, useEffect, useCallback, useState } from "react";
import { Link } from "wouter";
import { Shell } from "@/components/layout/Shell";

import { 
  Search,
  Compass,
  ArrowRight,
  MapPin,
  Anchor,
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
  Droplets,
  Construction,
  UtensilsCrossed,
  Stethoscope,
  GraduationCap,
  Phone,
  ExternalLink,
  ChevronRight,
  Car,
} from "lucide-react";
import lighthouseImg from "@assets/cambridge-lighthouse-hero.png";

function BoatWaves() {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none z-20 overflow-hidden">
      <svg className="absolute bottom-0 w-[200%] h-28 animate-wave-swell-1" viewBox="0 0 2880 120" preserveAspectRatio="none" style={{ opacity: 0.25 }}>
        <path fill="rgba(135,206,250,0.5)">
          <animate
            attributeName="d"
            values="
              M0,70 C120,40 240,90 360,60 C480,30 600,80 720,55 C840,30 960,75 1080,50 C1200,25 1320,70 1440,50 C1560,30 1680,75 1800,55 C1920,35 2040,80 2160,60 C2280,40 2400,75 2520,50 C2640,25 2760,65 2880,50 L2880,120 L0,120 Z;
              M0,50 C120,75 240,35 360,65 C480,85 600,40 720,70 C840,90 960,45 1080,75 C1200,55 1320,35 1440,65 C1560,85 1680,40 1800,70 C1920,50 2040,35 2160,65 C2280,85 2400,45 2520,70 C2640,50 2760,35 2880,60 L2880,120 L0,120 Z;
              M0,60 C120,30 240,80 360,45 C480,70 600,35 720,65 C840,40 960,85 1080,55 C1200,80 1320,40 1440,70 C1560,45 1680,80 1800,50 C1920,75 2040,40 2160,70 C2280,45 2400,80 2520,55 C2640,75 2760,40 2880,55 L2880,120 L0,120 Z;
              M0,70 C120,40 240,90 360,60 C480,30 600,80 720,55 C840,30 960,75 1080,50 C1200,25 1320,70 1440,50 C1560,30 1680,75 1800,55 C1920,35 2040,80 2160,60 C2280,40 2400,75 2520,50 C2640,25 2760,65 2880,50 L2880,120 L0,120 Z"
            dur="8s"
            repeatCount="indefinite"
          />
        </path>
      </svg>

      <svg className="absolute bottom-0 w-[200%] h-24 animate-wave-swell-2" viewBox="0 0 2880 120" preserveAspectRatio="none" style={{ opacity: 0.35 }}>
        <path fill="rgba(100,180,230,0.4)">
          <animate
            attributeName="d"
            values="
              M0,65 C160,85 320,45 480,70 C640,90 800,50 960,75 C1120,55 1280,85 1440,65 C1600,45 1760,80 1920,60 C2080,85 2240,50 2400,70 C2560,45 2720,80 2880,60 L2880,120 L0,120 Z;
              M0,80 C160,50 320,85 480,55 C640,35 800,75 960,50 C1120,80 1280,45 1440,75 C1600,90 1760,55 1920,80 C2080,50 2240,85 2400,55 C2560,80 2720,45 2880,70 L2880,120 L0,120 Z;
              M0,55 C160,80 320,40 480,75 C640,55 800,85 960,60 C1120,40 1280,75 1440,55 C1600,80 1760,45 1920,70 C2080,55 2240,40 2400,75 C2560,55 2720,85 2880,65 L2880,120 L0,120 Z;
              M0,65 C160,85 320,45 480,70 C640,90 800,50 960,75 C1120,55 1280,85 1440,65 C1600,45 1760,80 1920,60 C2080,85 2240,50 2400,70 C2560,45 2720,80 2880,60 L2880,120 L0,120 Z"
            dur="8s"
            begin="0.5s"
            repeatCount="indefinite"
          />
        </path>
      </svg>

      <svg className="absolute bottom-0 w-[200%] h-20 animate-wave-swell-3" viewBox="0 0 2880 120" preserveAspectRatio="none" style={{ opacity: 0.6 }}>
        <path fill="hsl(var(--background))">
          <animate
            attributeName="d"
            values="
              M0,75 C180,55 360,90 540,65 C720,45 900,80 1080,60 C1260,40 1440,75 1620,55 C1800,80 1980,50 2160,70 C2340,50 2520,80 2700,60 L2880,65 L2880,120 L0,120 Z;
              M0,60 C180,80 360,50 540,75 C720,55 900,40 1080,70 C1260,85 1440,55 1620,75 C1800,50 1980,80 2160,55 C2340,75 2520,45 2700,70 L2880,55 L2880,120 L0,120 Z;
              M0,70 C180,45 360,80 540,55 C720,80 900,50 1080,75 C1260,50 1440,80 1620,60 C1800,40 1980,75 2160,55 C2340,80 2520,50 2700,65 L2880,70 L2880,120 L0,120 Z;
              M0,75 C180,55 360,90 540,65 C720,45 900,80 1080,60 C1260,40 1440,75 1620,55 C1800,80 1980,50 2160,70 C2340,50 2520,80 2700,60 L2880,65 L2880,120 L0,120 Z"
            dur="8s"
            begin="1s"
            repeatCount="indefinite"
          />
        </path>
      </svg>
    </div>
  );
}

function useMousePosition(containerRef: React.RefObject<HTMLElement | null>) {
  const [mouse, setMouse] = useState({ x: -1000, y: -1000 });
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };
    const handleLeave = () => setMouse({ x: -1000, y: -1000 });
    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [containerRef]);
  return mouse;
}

function RepelWord({ word, mouse, baseDelay, index, total, className: extraClass = "" }: {
  word: string; mouse: { x: number; y: number }; baseDelay: number; index: number; total: number; className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const vel = useRef({ x: 0, y: 0 });
  const rot = useRef(0);
  const rotVel = useRef(0);
  const animFrame = useRef<number>(0);
  const [style, setStyle] = useState({ x: 0, y: 0, rot: 0, phase: "idle" as "idle" | "flying" | "returning" });
  const phase = useRef<"idle" | "flying" | "returning">("idle");
  const triggered = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const parent = el.closest("section")?.getBoundingClientRect();
    if (!parent) return;

    const elCenterX = rect.left - parent.left + rect.width / 2 - pos.current.x;
    const elCenterY = rect.top - parent.top + rect.height / 2 - pos.current.y;
    const dx = elCenterX - mouse.x;
    const dy = elCenterY - mouse.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const radius = 180;

    if (dist < radius && dist > 0 && !triggered.current && phase.current === "idle") {
      triggered.current = true;
      phase.current = "flying";
      const proximity = 1 - dist / radius;
      vel.current.y = -(40 + proximity * 60 + Math.random() * 30);
      vel.current.x = (Math.random() - 0.5) * 60;
      rotVel.current = (Math.random() - 0.5) * 25;
    }
  }, [mouse]);

  useEffect(() => {
    const gravity = 1.8;

    const tick = () => {
      if (phase.current === "flying") {
        vel.current.y += gravity;
        vel.current.x *= 0.99;
        pos.current.x += vel.current.x;
        pos.current.y += vel.current.y;
        rotVel.current *= 0.97;
        rot.current += rotVel.current;

        if (pos.current.y >= 0 && vel.current.y > 0) {
          pos.current = { x: 0, y: 0 };
          vel.current = { x: 0, y: 0 };
          rot.current = 0;
          rotVel.current = 0;
          phase.current = "idle";
          triggered.current = false;
          setStyle({ x: 0, y: 0, rot: 0, phase: "idle" });
        } else {
          setStyle({ x: pos.current.x, y: pos.current.y, rot: rot.current, phase: "flying" });
        }
      }

      animFrame.current = requestAnimationFrame(tick);
    };

    animFrame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animFrame.current);
  }, []);

  return (
    <span
      ref={ref}
      className="inline-block"
      style={{
        transform: `translate(${style.x}px, ${style.y}px) rotate(${style.rot}deg)`,
        willChange: "transform",
        opacity: style.phase === "flying" ? 0.85 : 1,
      }}
    >
      <span
        className={`inline-block ${extraClass}`}
        style={{
          animation: `letter-bob 4s ease-in-out infinite`,
          animationDelay: `${baseDelay + (index / total) * 1.5}s`,
        }}
      >
        {word}
      </span>
    </span>
  );
}

function FloatingText({ text, className = "", baseDelay = 0, mouse }: {
  text: string; className?: string; baseDelay?: number; mouse: { x: number; y: number };
}) {
  const words = text.split(" ");
  return (
    <span className={`inline-flex flex-wrap justify-center gap-x-[0.3em] ${className}`}>
      {words.map((word, i) => (
        <RepelWord key={i} word={word} mouse={mouse} baseDelay={baseDelay} index={i} total={words.length} />
      ))}
    </span>
  );
}

function Windmill({ side }: { side: "left" | "right" }) {
  return (
    <div className={`absolute top-1/2 -translate-y-1/2 z-10 pointer-events-none hidden lg:block ${side === "left" ? "left-8" : "right-8"}`}>
      <svg width="60" height="160" viewBox="0 0 60 160" className="drop-shadow-lg">
        <line x1="30" y1="80" x2="30" y2="158" stroke="rgba(255,255,255,0.4)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="30" cy="80" r="4" fill="rgba(255,255,255,0.6)" />
        <g className="origin-center animate-spin-slow" style={{ transformOrigin: "30px 80px" }}>
          <line x1="30" y1="80" x2="30" y2="25" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="30,25 24,30 30,80" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
          <line x1="30" y1="80" x2="77" y2="107" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="77,107 72,100 30,80" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
          <line x1="30" y1="80" x2="-17" y2="107" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="-17,107 -12,100 30,80" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
        </g>
      </svg>
    </div>
  );
}

function TracingCar({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const animFrame = useRef<number>(0);
  const cards = useRef<DOMRect[]>([]);
  const pathPoints = useRef<{ x: number; y: number; angle: number }[]>([]);

  useEffect(() => {
    const buildPath = () => {
      const container = containerRef.current;
      if (!container) return;
      const cardEls = container.querySelectorAll("[data-testid^='feature-card-']");
      const containerRect = container.getBoundingClientRect();
      const pts: { x: number; y: number; angle: number }[] = [];

      cardEls.forEach((card) => {
        const r = card.getBoundingClientRect();
        const left = r.left - containerRect.left;
        const top = r.top - containerRect.top;
        const right = left + r.width;
        const bottom = top + r.height;
        const pad = 4;

        pts.push({ x: left - pad, y: top - pad, angle: 0 });
        pts.push({ x: right + pad, y: top - pad, angle: 0 });
        pts.push({ x: right + pad, y: bottom + pad, angle: 90 });
        pts.push({ x: left - pad, y: bottom + pad, angle: 180 });
      });

      if (pts.length === 0) return;

      const segments: { x: number; y: number; angle: number }[] = [];
      for (let c = 0; c < cardEls.length; c++) {
        const base = c * 4;
        const tl = pts[base];
        const tr = pts[base + 1];
        const br = pts[base + 2];
        const bl = pts[base + 3];
        const steps = 40;
        for (let i = 0; i <= steps; i++) {
          const t = i / steps;
          segments.push({ x: tl.x + (tr.x - tl.x) * t, y: tl.y, angle: 0 });
        }
        for (let i = 0; i <= steps; i++) {
          const t = i / steps;
          segments.push({ x: tr.x, y: tr.y + (br.y - tr.y) * t, angle: 90 });
        }
        for (let i = 0; i <= steps; i++) {
          const t = i / steps;
          segments.push({ x: br.x + (bl.x - br.x) * t, y: br.y, angle: 180 });
        }
        for (let i = 0; i <= steps; i++) {
          const t = i / steps;
          segments.push({ x: bl.x, y: bl.y + (tl.y - bl.y) * t, angle: 270 });
        }
      }

      pathPoints.current = segments;
    };

    buildPath();
    window.addEventListener("resize", buildPath);

    const tick = () => {
      const car = carRef.current;
      if (!car || pathPoints.current.length === 0) {
        animFrame.current = requestAnimationFrame(tick);
        return;
      }

      progress.current = (progress.current + 0.3) % pathPoints.current.length;
      const idx = Math.floor(progress.current);
      const pt = pathPoints.current[idx];
      const nextPt = pathPoints.current[(idx + 1) % pathPoints.current.length];

      const angle = Math.atan2(nextPt.y - pt.y, nextPt.x - pt.x) * (180 / Math.PI);

      car.style.transform = `translate(${pt.x - 12}px, ${pt.y - 12}px) rotate(${angle}deg)`;
      animFrame.current = requestAnimationFrame(tick);
    };

    animFrame.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(animFrame.current);
      window.removeEventListener("resize", buildPath);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <div
        ref={carRef}
        className="absolute z-20 pointer-events-none"
        style={{ willChange: "transform" }}
      >
        <Car className="w-6 h-6 text-primary drop-shadow-md" />
      </div>
      {children}
    </div>
  );
}

function WaterOverlay() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="absolute inset-0 animate-water-shimmer-1" style={{
        background: "repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(255,255,255,0.03) 40px, transparent 80px)",
        backgroundSize: "100% 80px",
      }} />
      <div className="absolute inset-0 animate-water-shimmer-2" style={{
        background: "repeating-linear-gradient(15deg, transparent, transparent 60px, rgba(135,206,250,0.04) 60px, transparent 120px)",
        backgroundSize: "100% 120px",
      }} />
      <div className="absolute inset-0 animate-water-shimmer-3" style={{
        background: "repeating-linear-gradient(-10deg, transparent, transparent 50px, rgba(255,255,255,0.025) 50px, transparent 100px)",
        backgroundSize: "100% 100px",
      }} />

      <div className="absolute inset-0 animate-caustics-1" style={{
        background: "radial-gradient(ellipse 600px 200px at 20% 60%, rgba(135,206,250,0.06) 0%, transparent 70%), radial-gradient(ellipse 400px 150px at 70% 40%, rgba(135,206,250,0.05) 0%, transparent 70%)",
      }} />
      <div className="absolute inset-0 animate-caustics-2" style={{
        background: "radial-gradient(ellipse 500px 180px at 50% 70%, rgba(173,216,230,0.05) 0%, transparent 70%), radial-gradient(ellipse 350px 120px at 30% 30%, rgba(135,206,250,0.04) 0%, transparent 70%)",
      }} />
    </div>
  );
}

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const mouse = useMousePosition(heroRef);

  const quickLinks = [
    { icon: Droplets, label: "Pay Your Water Bill", href: "/services/water", color: "text-blue-500" },
    { icon: Construction, label: "Home Repair Help", href: "/services/home-repair", color: "text-amber-600" },
    { icon: UtensilsCrossed, label: "Food Pantry Locations", href: "/services/food", color: "text-emerald-500" },
    { icon: Stethoscope, label: "Health & Medical Help", href: "/services/health", color: "text-rose-500" },
    { icon: GraduationCap, label: "Schools & Education", href: "/services/education", color: "text-violet-500" },
    { icon: Car, label: "Vehicle & Transportation", href: "/services/vehicle", color: "text-orange-500" },
    { icon: Phone, label: "City Hall Directory", href: "/contact", color: "text-sky-500" },
    { icon: CalendarDays, label: "Upcoming Events", href: "/calendar", color: "text-indigo-500" },
  ];

  return (
    <Shell>
      <section ref={heroRef} className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={lighthouseImg}
            alt="Cambridge Maryland waterfront at sunset"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628]/80 via-[#0a1628]/60 to-[#0a1628]/90" />
        </div>

        <WaterOverlay />

        <Windmill side="left" />
        <Windmill side="right" />

        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center py-20">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md text-white/90 text-sm rounded-full border border-white/20 mb-8 animate-fade-in-down"
            style={{ animation: "fade-in-down 0.8s ease-out forwards, letter-bob 3.5s ease-in-out 1s infinite" }}
          >
            <MapPin className="w-4 h-4" />
            <span>A local help guide for Cambridge, MD residents</span>
          </div>

          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight" data-testid="hero-heading">
            <FloatingText text="Your Neighbor on" baseDelay={0} mouse={mouse} />
            <span className="flex flex-wrap justify-center gap-x-[0.3em]">
              {["the", "Choptank"].map((word, i) => (
                <RepelWord
                  key={i}
                  word={word}
                  mouse={mouse}
                  baseDelay={0.3}
                  index={i}
                  total={2}
                  className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-400"
                />
              ))}
            </span>
          </h1>

          <p className="font-display text-xl md:text-2xl text-white font-semibold mb-3">
            <FloatingText text="Access your city, all in one place" baseDelay={0.5} mouse={mouse} />
          </p>
          <p className="text-base md:text-lg text-white/75 leading-relaxed max-w-2xl mx-auto mb-10">
            <FloatingText text="Whether you need to pay a bill, find out what's happening," baseDelay={0.2} mouse={mouse} />
            <br className="hidden sm:block" />
            <FloatingText text="or connect with local support, we're here to help." baseDelay={0.6} mouse={mouse} />
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/get-help"
              className="group w-full sm:w-auto px-8 py-4 rounded-xl bg-white text-[#1a3a5c] font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 hover:bg-white/90 hover:scale-105 hover:shadow-xl hover:shadow-white/10"
              data-testid="hero-get-help"
              style={{ animation: "letter-bob 3s ease-in-out infinite", animationDelay: "0s" }}
            >
              Get Help
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/services"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 hover:bg-white/20 hover:scale-105"
              data-testid="hero-browse-services"
              style={{ animation: "letter-bob 3.2s ease-in-out infinite", animationDelay: "0.4s" }}
            >
              <Compass className="w-5 h-5" />
              Browse Services
            </Link>
          </div>
        </div>

        <BoatWaves />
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
              Cambridge Connect puts local resources, events, deals, and community tools all under one roof. Here's what's waiting for you.
            </p>
          </div>

          <TracingCar>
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
          </TracingCar>
        </div>
      </section>

      <section className="py-20 bg-muted/30 border-y border-border">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-primary font-semibold text-sm uppercase tracking-wider mb-3">
              <Compass className="w-4 h-4" />
              Jump Right In
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
              Popular Quick Links
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              The things Cambridge residents ask about most — one click away.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {quickLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group flex items-center gap-4 bg-card border border-border rounded-xl px-5 py-4 transition-all duration-200 hover:shadow-md hover:border-primary/30 hover:bg-primary/[0.02]"
                data-testid={`quick-link-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className={`w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110 ${item.color}`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <span className="font-display font-semibold text-foreground text-base">{item.label}</span>
                <ChevronRight className="w-4 h-4 text-muted-foreground ml-auto transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary" />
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
            Cambridge Connect is a community resource guide. It is <strong>not</strong> an official City of Cambridge or Dorchester County website.
          </p>
          <p className="text-muted-foreground/60 text-xs">
            Information is provided as a convenience and may not always be current. Always verify with official sources.
          </p>
        </div>
      </section>
    </Shell>
  );
}
