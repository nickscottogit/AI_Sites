import { useState, useMemo } from "react";
import { Link } from "wouter";
import { Shell } from "@/components/layout/Shell";
import { useServices } from "@/hooks/use-services";
import { CATEGORY_LABELS, type Category } from "@shared/schema";
import {
  Search,
  ExternalLink,
  Phone,
  Mail,
  ArrowLeft,
  UtensilsCrossed,
  Droplets,
  Home,
  DollarSign,
  Users,
  Shirt,
  Zap,
  Car,
  Baby,
  Heart,
  HardHat,
  AlertTriangle,
} from "lucide-react";

const TOPICS = [
  {
    id: "food",
    name: "Food",
    icon: UtensilsCrossed,
    color: "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
    borderColor: "border-orange-200 dark:border-orange-800",
    hoverColor: "hover:bg-orange-50 dark:hover:bg-orange-900/20",
    searchTerms: ["food", "meal", "pantry", "SNAP", "groceries", "hunger", "nutrition"],
    categories: ["food-basic-help"] as Category[],
  },
  {
    id: "water",
    name: "Water",
    icon: Droplets,
    color: "bg-sky-100 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400",
    borderColor: "border-sky-200 dark:border-sky-800",
    hoverColor: "hover:bg-sky-50 dark:hover:bg-sky-900/20",
    searchTerms: ["water", "sewer", "utility", "bill"],
    categories: ["bills-payments"] as Category[],
  },
  {
    id: "shelter",
    name: "Shelter",
    icon: Home,
    color: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
    borderColor: "border-amber-200 dark:border-amber-800",
    hoverColor: "hover:bg-amber-50 dark:hover:bg-amber-900/20",
    searchTerms: ["housing", "shelter", "rent", "home", "building"],
    categories: ["permits-forms", "food-basic-help"] as Category[],
  },
  {
    id: "money",
    name: "Money",
    icon: DollarSign,
    color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
    borderColor: "border-emerald-200 dark:border-emerald-800",
    hoverColor: "hover:bg-emerald-50 dark:hover:bg-emerald-900/20",
    searchTerms: ["bill", "payment", "assistance", "financial", "income", "money"],
    categories: ["bills-payments"] as Category[],
  },
  {
    id: "friends",
    name: "Friends",
    icon: Users,
    color: "bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400",
    borderColor: "border-violet-200 dark:border-violet-800",
    hoverColor: "hover:bg-violet-50 dark:hover:bg-violet-900/20",
    searchTerms: ["community", "social", "senior", "group", "volunteer"],
    categories: ["senior-services"] as Category[],
  },
  {
    id: "clothes",
    name: "Clothes",
    icon: Shirt,
    color: "bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400",
    borderColor: "border-pink-200 dark:border-pink-800",
    hoverColor: "hover:bg-pink-50 dark:hover:bg-pink-900/20",
    searchTerms: ["clothes", "clothing", "basic needs", "donation"],
    categories: ["food-basic-help"] as Category[],
  },
  {
    id: "energy",
    name: "Energy",
    icon: Zap,
    color: "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400",
    borderColor: "border-yellow-200 dark:border-yellow-800",
    hoverColor: "hover:bg-yellow-50 dark:hover:bg-yellow-900/20",
    searchTerms: ["electric", "utility", "energy", "power", "bill"],
    categories: ["bills-payments"] as Category[],
  },
  {
    id: "vehicle",
    name: "Motor Vehicle",
    icon: Car,
    color: "bg-slate-100 text-slate-600 dark:bg-slate-900/30 dark:text-slate-400",
    borderColor: "border-slate-200 dark:border-slate-800",
    hoverColor: "hover:bg-slate-50 dark:hover:bg-slate-900/20",
    searchTerms: ["vehicle", "car", "transportation", "rides", "bus", "abandoned"],
    categories: ["report-issue", "senior-services"] as Category[],
  },
  {
    id: "children",
    name: "Children",
    icon: Baby,
    color: "bg-teal-100 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400",
    borderColor: "border-teal-200 dark:border-teal-800",
    hoverColor: "hover:bg-teal-50 dark:hover:bg-teal-900/20",
    searchTerms: ["child", "children", "family", "youth", "kid"],
    categories: ["food-basic-help", "senior-services"] as Category[],
  },
  {
    id: "health",
    name: "Health",
    icon: Heart,
    color: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400",
    borderColor: "border-red-200 dark:border-red-800",
    hoverColor: "hover:bg-red-50 dark:hover:bg-red-900/20",
    searchTerms: ["health", "medical", "doctor", "disability", "Medicaid"],
    categories: ["senior-services"] as Category[],
  },
  {
    id: "permits",
    name: "Permits",
    icon: HardHat,
    color: "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400",
    borderColor: "border-indigo-200 dark:border-indigo-800",
    hoverColor: "hover:bg-indigo-50 dark:hover:bg-indigo-900/20",
    searchTerms: ["permit", "building", "construction", "zoning", "forms", "ordinances"],
    categories: ["permits-forms"] as Category[],
  },
  {
    id: "city-issues",
    name: "City Issues",
    icon: AlertTriangle,
    color: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
    borderColor: "border-orange-200 dark:border-orange-800",
    hoverColor: "hover:bg-orange-50 dark:hover:bg-orange-900/20",
    searchTerms: ["pothole", "street light", "dumping", "complaint", "maintenance", "report"],
    categories: ["report-issue"] as Category[],
  },
];

export default function Services() {
  const { data: services, isLoading } = useServices();
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const selectedTopic = TOPICS.find((t) => t.id === activeTopic);

  const filteredServices = useMemo(() => {
    if (!services) return [];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return services.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          (s.tags && s.tags.some((t) => t.toLowerCase().includes(q)))
      );
    }

    if (!selectedTopic) return [];

    return services.filter((s) => {
      const inCategory = selectedTopic.categories.includes(s.category as Category);
      const matchesTags =
        s.tags &&
        s.tags.some((tag) =>
          selectedTopic.searchTerms.some((term) =>
            tag.toLowerCase().includes(term.toLowerCase())
          )
        );
      const matchesDesc = selectedTopic.searchTerms.some((term) =>
        s.description.toLowerCase().includes(term.toLowerCase())
      );
      return inCategory || matchesTags || matchesDesc;
    });
  }, [services, activeTopic, searchQuery, selectedTopic]);

  return (
    <Shell>
      <div className="bg-muted/30 border-b border-border py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1
              className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3"
              data-testid="text-page-title"
            >
              What do you need help with?
            </h1>
            <p className="text-lg text-muted-foreground mb-6">
              Pick a topic below, or search for something specific.
            </p>

            <div className="relative max-w-xl">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-muted-foreground" />
              </div>
              <input
                type="text"
                placeholder="Search all services..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (e.target.value.trim()) setActiveTopic(null);
                }}
                data-testid="input-search"
                className="block w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-border bg-card text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none text-base"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        {!activeTopic && !searchQuery.trim() ? (
          <div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5"
            data-testid="topic-grid"
          >
            {TOPICS.map((topic) => {
              const Icon = topic.icon;
              return (
                <button
                  key={topic.id}
                  onClick={() => {
                    setActiveTopic(topic.id);
                    setSearchQuery("");
                  }}
                  data-testid={`button-topic-${topic.id}`}
                  className={`group flex flex-col items-center justify-center gap-3 p-6 md:p-8 rounded-3xl border-2 ${topic.borderColor} bg-card ${topic.hoverColor} transition-all cursor-pointer aspect-square`}
                >
                  <div
                    className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl ${topic.color} flex items-center justify-center transition-transform group-hover:scale-110`}
                  >
                    <Icon className="w-8 h-8 md:w-10 md:h-10" strokeWidth={1.8} />
                  </div>
                  <span className="font-display font-bold text-base md:text-lg text-foreground text-center leading-tight">
                    {topic.name}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div>
            <button
              onClick={() => {
                setActiveTopic(null);
                setSearchQuery("");
              }}
              data-testid="button-back-topics"
              className="inline-flex items-center gap-2 text-base font-medium text-muted-foreground hover:text-foreground mb-6 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" /> Back to all topics
            </button>

            {selectedTopic && (
              <div className="flex items-center gap-4 mb-8">
                <div
                  className={`w-14 h-14 rounded-2xl ${selectedTopic.color} flex items-center justify-center`}
                >
                  <selectedTopic.icon className="w-7 h-7" strokeWidth={1.8} />
                </div>
                <div>
                  <h2
                    className="font-display text-2xl font-bold text-foreground"
                    data-testid="text-topic-title"
                  >
                    {selectedTopic.name}
                  </h2>
                  <p className="text-muted-foreground text-base">
                    {filteredServices.length} resource
                    {filteredServices.length !== 1 ? "s" : ""} found
                  </p>
                </div>
              </div>
            )}

            {searchQuery.trim() && (
              <div className="mb-8">
                <h2
                  className="font-display text-2xl font-bold text-foreground"
                  data-testid="text-search-results-title"
                >
                  Search results
                </h2>
                <p className="text-muted-foreground text-base mt-1">
                  {filteredServices.length} result
                  {filteredServices.length !== 1 ? "s" : ""} for &ldquo;
                  {searchQuery}&rdquo;
                </p>
              </div>
            )}

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-44 bg-card rounded-2xl border border-border animate-pulse"
                  />
                ))}
              </div>
            ) : filteredServices.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredServices.map((service) => (
                  <div
                    key={service.id}
                    data-testid={`card-service-${service.id}`}
                    className="bg-card border border-border rounded-2xl p-6 flex flex-col justify-between"
                  >
                    <div>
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
                          data-testid={`link-phone-${service.id}`}
                          className="inline-flex items-center gap-1.5 text-sm text-primary font-medium hover:underline"
                        >
                          <Phone className="w-4 h-4" /> {service.phone}
                        </a>
                      )}
                      {service.email && (
                        <a
                          href={`mailto:${service.email}`}
                          data-testid={`link-email-${service.id}`}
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
                          data-testid={`link-official-${service.id}`}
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
                <h3 className="font-display text-xl font-bold text-foreground mb-2">
                  No results found
                </h3>
                <p className="text-base text-muted-foreground mb-6">
                  Try a different topic or search term.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setActiveTopic(null);
                  }}
                  data-testid="button-clear-filters"
                  className="text-primary font-medium hover:underline text-base"
                >
                  Back to all topics
                </button>
              </div>
            )}

            <div className="mt-10 p-6 bg-primary/5 rounded-2xl border border-primary/10 text-center">
              <p className="text-base text-foreground font-medium mb-3">
                Can't find what you're looking for?
              </p>
              <Link
                href="/get-help"
                data-testid="link-get-help-cta"
                className="inline-flex items-center justify-center px-6 py-3 rounded-2xl bg-primary text-primary-foreground font-semibold text-base"
              >
                Request Help
              </Link>
            </div>
          </div>
        )}
      </div>
    </Shell>
  );
}
