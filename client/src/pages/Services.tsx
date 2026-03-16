import { useState, useMemo } from "react";
import { Link } from "wouter";
import { Shell } from "@/components/layout/Shell";
import { useServices } from "@/hooks/use-services";
import { CATEGORY_LABELS, type Category } from "@shared/schema";
import { Search, ExternalLink, Phone, Mail, ArrowLeft } from "lucide-react";
import { TOPICS } from "@/data/topics";
import { PinButton } from "@/components/PinButton";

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
