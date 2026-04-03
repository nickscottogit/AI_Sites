import { useState, useMemo, useRef, useEffect } from "react";
import { Link } from "wouter";
import { Shell } from "@/components/layout/Shell";
import { useServices } from "@/hooks/use-services";
import { CATEGORY_LABELS, type Category } from "@shared/schema";
import { Search, ExternalLink, Phone, Mail, ArrowLeft } from "lucide-react";
import { TOPICS } from "@/data/topics";
import { PinButton } from "@/components/PinButton";

function RealisticCar({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 24" fill="none" className={className}>
      {/* Truck bed sides and back */}
      <rect x="20" y="9" width="34" height="6" fill="hsl(var(--primary))" opacity="0.9" />
      <rect x="52" y="9" width="2" height="6" fill="hsl(var(--primary))" opacity="0.95" />
      <path d="M20 15h34v2c0 0.8-0.6 1.5-1.5 1.5H21.5c-0.9 0-1.5-0.7-1.5-1.5v-2z" fill="hsl(var(--primary))" opacity="0.85" />
      
      {/* Cab body */}
      <rect x="6" y="10" width="14" height="5" fill="hsl(var(--primary))" opacity="0.95" rx="1" />
      
      {/* Cab roof */}
      <path d="M8 10L10 6h10l2 4H8z" fill="hsl(var(--primary))" opacity="0.85" />
      
      {/* Windshield */}
      <rect x="9" y="7" width="8" height="3.5" fill="hsl(210 70% 80%)" opacity="0.7" rx="0.5" />
      <line x1="13" y1="7" x2="13" y2="10.5" stroke="hsl(var(--primary))" strokeWidth="0.3" opacity="0.4" />
      
      {/* Side window */}
      <rect x="17" y="9" width="3" height="2.5" fill="hsl(210 70% 80%)" opacity="0.6" rx="0.3" />
      
      {/* Bumper */}
      <rect x="4" y="15" width="2" height="1" fill="hsl(0 0% 30%)" />
      
      {/* Bumper guards */}
      <rect x="4.5" y="14.8" width="1" height="0.4" fill="hsl(30 70% 50%)" opacity="0.8" />
      
      {/* Headlights */}
      <circle cx="5" cy="11.5" r="0.8" fill="hsl(45 90% 65%)" opacity="0.9" />
      <circle cx="5" cy="13.5" r="0.8" fill="hsl(45 90% 65%)" opacity="0.85" />
      
      {/* Grille */}
      <rect x="4.8" y="11.8" width="1.4" height="1.4" fill="none" stroke="hsl(0 0% 40%)" strokeWidth="0.2" opacity="0.5" />
      <line x1="5.2" y1="12.2" x2="6.2" y2="12.2" stroke="hsl(0 0% 40%)" strokeWidth="0.15" opacity="0.4" />
      <line x1="5.2" y1="12.6" x2="6.2" y2="12.6" stroke="hsl(0 0% 40%)" strokeWidth="0.15" opacity="0.4" />
      
      {/* Side mirror */}
      <rect x="18.5" y="9.5" width="1.5" height="1" fill="hsl(210 70% 50%)" opacity="0.8" rx="0.2" />
      
      {/* Front wheel */}
      <circle cx="11" cy="17" r="2.8" fill="hsl(0 0% 20%)" />
      <circle cx="11" cy="17" r="1.7" fill="hsl(0 0% 35%)" />
      <circle cx="11" cy="17" r="0.9" fill="hsl(0 0% 55%)" />
      <circle cx="11" cy="17" r="0.4" fill="hsl(0 0% 30%)" />
      
      {/* Back wheel */}
      <circle cx="42" cy="17" r="2.8" fill="hsl(0 0% 20%)" />
      <circle cx="42" cy="17" r="1.7" fill="hsl(0 0% 35%)" />
      <circle cx="42" cy="17" r="0.9" fill="hsl(0 0% 55%)" />
      <circle cx="42" cy="17" r="0.4" fill="hsl(0 0% 30%)" />
      
      {/* Brake lights on truck bed */}
      <rect x="51" y="10.5" width="1.2" height="1.2" fill="hsl(0 80% 50%)" opacity="0.9" rx="0.2" />
      <rect x="51" y="12.5" width="1.2" height="1.2" fill="hsl(0 80% 50%)" opacity="0.9" rx="0.2" />
    </svg>
  );
}

function TracingCar({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const car = carRef.current;
    if (!container || !car) return;

    type CardRect = { cx: number; cy: number; left: number; top: number; right: number; bottom: number; index: number };

    let cardRects: CardRect[] = [];
    let currentCard = 0;
    let progress = 0;
    let visitedSet = new Set<number>();
    let animFrame = 0;

    const measureCards = () => {
      const cardEls = container.querySelectorAll("[data-testid^='button-topic-']");
      const cRect = container.getBoundingClientRect();
      cardRects = [];
      cardEls.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const pad = 6;
        cardRects.push({
          cx: r.left - cRect.left + r.width / 2,
          cy: r.top - cRect.top + r.height / 2,
          left: r.left - cRect.left - pad,
          top: r.top - cRect.top - pad,
          right: r.left - cRect.left + r.width + pad,
          bottom: r.top - cRect.top + r.height + pad,
          index: i,
        });
      });
      if (cardRects.length > 0 && currentCard >= cardRects.length) currentCard = 0;
    };

    const findNearest = (fromIdx: number): number => {
      if (visitedSet.size >= cardRects.length) visitedSet.clear();
      const from = cardRects[fromIdx];
      let best = -1;
      let bestDist = Infinity;
      for (let i = 0; i < cardRects.length; i++) {
        if (i === fromIdx || visitedSet.has(i)) continue;
        const dx = cardRects[i].cx - from.cx;
        const dy = cardRects[i].cy - from.cy;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < bestDist) { bestDist = d; best = i; }
      }
      if (best === -1) {
        visitedSet.clear();
        return (fromIdx + 1) % cardRects.length;
      }
      return best;
    };

    const getPointOnPerimeter = (card: CardRect, t: number): { x: number; y: number } => {
      const w = card.right - card.left;
      const h = card.bottom - card.top;
      const perimeter = 2 * (w + h);
      const d = ((t % 1) + 1) % 1 * perimeter;

      if (d < w) return { x: card.left + d, y: card.top };
      if (d < w + h) return { x: card.right, y: card.top + (d - w) };
      if (d < 2 * w + h) return { x: card.right - (d - w - h), y: card.bottom };
      return { x: card.left, y: card.bottom - (d - 2 * w - h) };
    };

    measureCards();
    window.addEventListener("resize", measureCards);

    let transitioning = false;
    let transFrom = { x: 0, y: 0 };
    let transTo = { x: 0, y: 0 };
    let transProgress = 0;
    let transDuration = 0;

    const speed = 0.0015;
    const averagePerimeterLength = 600; // Typical card perimeter in pixels

    const tick = () => {
      if (cardRects.length === 0) {
        animFrame = requestAnimationFrame(tick);
        return;
      }

      let x: number, y: number, angle: number;

      if (transitioning) {
        transProgress += 1 / transDuration;
        if (transProgress >= 1) {
          transitioning = false;
          progress = 0;
          transProgress = 1;
        }
        const ease = transProgress < 0.5
          ? 2 * transProgress * transProgress
          : 1 - Math.pow(-2 * transProgress + 2, 2) / 2;
        x = transFrom.x + (transTo.x - transFrom.x) * ease;
        y = transFrom.y + (transTo.y - transFrom.y) * ease;
        angle = Math.atan2(transTo.y - transFrom.y, transTo.x - transFrom.x) * (180 / Math.PI);
      } else {
        progress += speed;
        if (progress >= 1) {
          visitedSet.add(currentCard);
          const prevCard = currentCard;
          currentCard = findNearest(currentCard);
          const fromPt = getPointOnPerimeter(cardRects[prevCard], 1);
          const toPt = getPointOnPerimeter(cardRects[currentCard], 0);
          transFrom = fromPt;
          transTo = toPt;
          
          // Calculate distance between tiles
          const dx = toPt.x - fromPt.x;
          const dy = toPt.y - fromPt.y;
          const transDistance = Math.sqrt(dx * dx + dy * dy);
          
          // Calculate how long the transition should take to maintain constant velocity
          // speed * averagePerimeterLength gives pixels per frame on the perimeter
          // transDuration = transDistance / (pixels per frame)
          const pixelsPerFrame = speed * averagePerimeterLength;
          transDuration = Math.max(transDistance / pixelsPerFrame, 1); // At least 1 frame
          
          transProgress = 0;
          transitioning = true;
          progress = 0;
        }
        const pt = getPointOnPerimeter(cardRects[currentCard], progress);
        const pt2 = getPointOnPerimeter(cardRects[currentCard], progress + 0.01);
        x = pt.x;
        y = pt.y;
        angle = Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * (180 / Math.PI);
      }

      car.style.transform = `translate(${x - 20}px, ${y - 8}px) rotate(${angle}deg)`;
      animFrame = requestAnimationFrame(tick);
    };

    animFrame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener("resize", measureCards);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <div
        ref={carRef}
        className="absolute z-20 pointer-events-none"
        style={{ willChange: "transform" }}
      >
        <RealisticCar className="w-10 h-5 drop-shadow-lg" />
      </div>
      {children}
    </div>
  );
}

export default function Services() {
  const { data: services, isLoading } = useServices();
  const [searchQuery, setSearchQuery] = useState("");

  const searchResults = useMemo(() => {
    if (!services || !searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return services.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        (s.tags && s.tags.some((t) => t.toLowerCase().includes(q)))
    );
  }, [services, searchQuery]);

  const isSearching = searchQuery.trim().length > 0;

  return (
    <Shell>
      <div className="bg-muted/30 border-b border-border py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1
              className="font-display text-3xl md:text-4xl font-bold text-foreground mb-5"
              data-testid="text-page-title"
            >
              What do you need?
            </h1>

            <div className="relative max-w-xl">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-muted-foreground" />
              </div>
              <input
                type="text"
                placeholder="Search all services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-search"
                className="block w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-border bg-card text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none text-base"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        {!isSearching ? (
          <TracingCar>
          <div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5"
            data-testid="topic-grid"
          >
            {TOPICS.map((topic) => {
              const Icon = topic.icon;
              return (
                <div key={topic.id} className="relative group/tile">
                  <Link
                    href={`/services/${topic.id}`}
                    data-testid={`button-topic-${topic.id}`}
                    className={`group flex flex-col items-center justify-center gap-3 p-6 md:p-8 rounded-3xl border-2 ${topic.borderColor} bg-card ${topic.hoverColor} transition-all cursor-pointer aspect-square no-underline w-full`}
                  >
                    <div
                      className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl ${topic.color} flex items-center justify-center transition-transform group-hover:scale-110`}
                    >
                      <Icon className="w-8 h-8 md:w-10 md:h-10" strokeWidth={1.8} />
                    </div>
                    <span className="font-display font-bold text-base md:text-lg text-foreground text-center leading-tight">
                      {topic.name}
                    </span>
                  </Link>
                  <PinButton
                    item={{
                      id: `topic-${topic.id}`,
                      type: "topic",
                      name: topic.name,
                      description: topic.intro,
                      topicId: topic.id,
                      topicName: topic.name,
                    }}
                    className="absolute top-2.5 right-2.5 opacity-0 group-hover/tile:opacity-100 focus:opacity-100 transition-opacity"
                  />
                </div>
              );
            })}
          </div>
          </TracingCar>
        ) : (
          <div>
            <button
              onClick={() => setSearchQuery("")}
              data-testid="button-back-topics"
              className="inline-flex items-center gap-2 text-base font-medium text-muted-foreground hover:text-foreground mb-6 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" /> Back to topics
            </button>

            <h2
              className="font-display text-2xl font-bold text-foreground mb-6"
              data-testid="text-search-results-title"
            >
              Results for &ldquo;{searchQuery}&rdquo;
            </h2>

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-44 bg-card rounded-2xl border border-border animate-pulse"
                  />
                ))}
              </div>
            ) : searchResults.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {searchResults.map((service) => (
                  <div
                    key={service.id}
                    data-testid={`card-service-${service.id}`}
                    className="relative bg-card border border-border rounded-2xl p-6 flex flex-col justify-between"
                  >
                    <PinButton
                      item={{
                        id: `service-${service.id}`,
                        type: "service",
                        name: service.name,
                        description: service.description,
                        phone: service.phone ?? undefined,
                        url: service.officialLink ?? undefined,
                      }}
                      className="absolute top-4 right-4"
                    />
                    <div className="pr-10">
                      <span className="inline-block px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs font-semibold mb-3 uppercase tracking-wide">
                        {CATEGORY_LABELS[service.category as Category]}
                      </span>
                      <h3 className="font-display font-bold text-lg text-foreground mb-2">
                        {service.name}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                        {service.description}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 mt-5 pt-4 border-t border-border/50">
                      {service.phone && (
                        <a
                          href={`tel:${service.phone}`}
                          className="inline-flex items-center gap-1.5 text-sm text-primary font-medium hover:underline"
                        >
                          <Phone className="w-4 h-4" /> {service.phone}
                        </a>
                      )}
                      {service.email && (
                        <a
                          href={`mailto:${service.email}`}
                          className="inline-flex items-center gap-1.5 text-sm text-primary font-medium hover:underline"
                        >
                          <Mail className="w-4 h-4" /> Email
                        </a>
                      )}
                      {service.officialLink && (
                        <a
                          href={service.officialLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm text-primary font-medium hover:underline ml-auto"
                        >
                          Visit site <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-card rounded-2xl border border-border border-dashed">
                <Search className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="font-display text-xl font-bold text-foreground mb-4">
                  Nothing found
                </h3>
                <button
                  onClick={() => setSearchQuery("")}
                  data-testid="button-clear-filters"
                  className="text-primary font-medium hover:underline text-base"
                >
                  Back to topics
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </Shell>
  );
}
