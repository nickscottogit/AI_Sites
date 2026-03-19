import { useState, useMemo, useRef, useEffect } from "react";
import { useParams, Link } from "wouter";
import { Shell } from "@/components/layout/Shell";
import { useServices } from "@/hooks/use-services";
import { useApprovedSubmissions } from "@/hooks/use-submissions";
import { CATEGORY_LABELS, type Category } from "@shared/schema";
import {
  ArrowLeft,
  ExternalLink,
  Phone,
  Mail,
  Search,
  HelpCircle,
  PlusCircle,
  MapPin,
} from "lucide-react";
import { getTopicById } from "@/data/topics";
import type { Subcategory, SubcategoryResource } from "@/data/topics";
import { PinButton } from "@/components/PinButton";

export default function CategoryDetail() {
  const params = useParams();
  const topicId = params.category as string;
  const topic = getTopicById(topicId);
  const { data: services, isLoading } = useServices();
  const { data: approvedSubmissions } = useApprovedSubmissions();
  const [activeSubcategory, setActiveSubcategory] = useState<string | null>(
    null
  );
  const [activeNestedSubcategory, setActiveNestedSubcategory] = useState<string | null>(
    null
  );
  const [searchQuery, setSearchQuery] = useState("");
  const resourceListRef = useRef<HTMLDivElement>(null);

  // Scroll to resource list when a subcategory is selected
  useEffect(() => {
    if ((activeSubcategory || activeNestedSubcategory) && resourceListRef.current) {
      // Use a small timeout to ensure DOM has updated
      setTimeout(() => {
        resourceListRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, [activeSubcategory, activeNestedSubcategory]);

  if (!topic) {
    return (
      <Shell>
        <div className="py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Topic not found</h1>
          <Link
            href="/services"
            className="text-primary hover:underline"
            data-testid="link-back-services"
          >
            Back to Services
          </Link>
        </div>
      </Shell>
    );
  }

  const Icon = topic.icon;
  const selectedSub = topic.subcategories.find(
    (s) => s.id === activeSubcategory
  );
  const selectedNestedSub = selectedSub?.subcategories?.find(
    (s) => s.id === activeNestedSubcategory
  );
  
  // For nested subcategories, get the current display list
  const displaySubcategories = selectedSub?.subcategories || topic.subcategories;
  const displayResources = selectedNestedSub?.resources || selectedSub?.resources;

  const relatedServices = useMemo(() => {
    if (!services) return [];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return services.filter(
        (s) =>
          (topic.categories.includes(s.category as Category) ||
            topic.searchTerms.some(
              (t) =>
                s.description.toLowerCase().includes(t.toLowerCase()) ||
                (s.tags &&
                  s.tags.some((tag) =>
                    tag.toLowerCase().includes(t.toLowerCase())
                  ))
            )) &&
          (s.name.toLowerCase().includes(q) ||
            s.description.toLowerCase().includes(q) ||
            (s.tags && s.tags.some((tag) => tag.toLowerCase().includes(q))))
      );
    }

    if (selectedNestedSub) {
      return services.filter((s) => {
        const inTopicCategory = topic.categories.includes(s.category as Category);
        const matchesSubTerms = selectedNestedSub.searchTerms.some(
          (term) =>
            s.name.toLowerCase().includes(term.toLowerCase()) ||
            (s.tags &&
              s.tags.some((tag) =>
                tag.toLowerCase().includes(term.toLowerCase())
              ))
        );
        return inTopicCategory && matchesSubTerms;
      });
    }

    if (selectedSub && !selectedSub.subcategories) {
      return services.filter((s) => {
        const inTopicCategory = topic.categories.includes(s.category as Category);
        const matchesSubTerms = selectedSub.searchTerms.some(
          (term) =>
            s.name.toLowerCase().includes(term.toLowerCase()) ||
            (s.tags &&
              s.tags.some((tag) =>
                tag.toLowerCase().includes(term.toLowerCase())
              ))
        );
        return inTopicCategory && matchesSubTerms;
      });
    }

    return services.filter((s) => {
      const inCategory = topic.categories.includes(s.category as Category);
      const matchesTags =
        s.tags &&
        s.tags.some((tag) =>
          topic.searchTerms.some((term) =>
            tag.toLowerCase().includes(term.toLowerCase())
          )
        );
      return inCategory && matchesTags;
    });
  }, [services, topic, selectedSub, searchQuery]);

  return (
    <Shell>
      <div className="bg-muted/30 border-b border-border py-10 md:py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground mb-6 transition-colors"
            data-testid="link-back-services"
          >
            <ArrowLeft className="w-4 h-4" /> All topics
          </Link>

          <div className="flex items-center gap-4 mb-4">
            <div
              className={`w-14 h-14 rounded-2xl ${topic.color} flex items-center justify-center shrink-0`}
            >
              <Icon className="w-7 h-7" strokeWidth={1.8} />
            </div>
            <h1
              className="font-display text-3xl md:text-4xl font-bold text-foreground"
              data-testid="text-topic-title"
            >
              {topic.name}
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl">
            {topic.intro}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10">
        {selectedSub?.subcategories && (
          <button
            onClick={() => {
              setActiveSubcategory(null);
              setActiveNestedSubcategory(null);
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground mb-6 transition-colors"
            data-testid="button-back-subcategory"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
        )}

        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold text-foreground mb-2">
            {selectedSub?.name || topic.name}
          </h2>
          <p className="text-muted-foreground">
            {selectedSub?.description || `Explore ${topic.name.toLowerCase()} options`}
          </p>
        </div>

        <div
          className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-10"
          data-testid="subcategory-grid"
        >
          {displaySubcategories.map((sub) => (
            <button
              key={sub.id}
              onClick={() => {
                if (selectedSub?.subcategories) {
                  setActiveNestedSubcategory(
                    activeNestedSubcategory === sub.id ? null : sub.id
                  );
                } else {
                  setActiveSubcategory(
                    activeSubcategory === sub.id ? null : sub.id
                  );
                }
                setSearchQuery("");
              }}
              data-testid={`button-sub-${sub.id}`}
              className={`text-left p-4 rounded-2xl border-2 transition-all ${
                (selectedSub?.subcategories ? activeNestedSubcategory : activeSubcategory) === sub.id
                  ? `${topic.borderColor} bg-card shadow-sm`
                  : "border-border bg-card hover:border-muted-foreground/20"
              }`}
            >
              <h3 className="font-display font-bold text-sm md:text-base text-foreground mb-1">
                {sub.name}
              </h3>
              <p className="text-xs md:text-sm text-muted-foreground leading-snug">
                {sub.description}
              </p>
            </button>
          ))}
        </div>

        {displayResources && displayResources.length > 0 && (
          <div ref={resourceListRef} className="mb-10 space-y-3" data-testid="resource-list">
            {selectedSub?.subcategories && (
              <h2 className="font-display text-lg font-bold text-foreground mb-3">
                {selectedNestedSub?.name} — Quick Links
              </h2>
            )}
            {displayResources.map((res, idx) => (
              <div
                key={idx}
                className="relative bg-card border border-border rounded-2xl p-4 pr-14 flex flex-col sm:flex-row sm:items-center gap-3"
                data-testid={`resource-${idx}`}
              >
                <PinButton
                  item={{
                    id: `resource-${topicId}-${res.name.toLowerCase().replace(/\s+/g, "-")}`,
                    type: "resource",
                    name: res.name,
                    description: res.description,
                    phone: res.phone,
                    address: res.address,
                    url: res.url || res.links?.[0]?.url,
                    links: res.links,
                    topicId,
                    topicName: topic.name,
                    subcategoryName: selectedNestedSub?.name || selectedSub?.name,
                  }}
                  className="absolute top-3 right-3"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-bold text-foreground">
                    {res.name}
                  </h3>
                  {res.description && (
                    <p className="text-sm text-muted-foreground">
                      {res.description}
                    </p>
                  )}
                  {res.address && (
                    <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                      <MapPin className="w-3.5 h-3.5 shrink-0" /> {res.address}
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  {res.phone && (
                    <a
                      href={`tel:${res.phone}`}
                      className="inline-flex items-center gap-1.5 text-sm text-primary font-medium hover:underline"
                    >
                      <Phone className="w-4 h-4" /> {res.phone}
                    </a>
                  )}
                  {res.links && res.links.map((link, linkIdx) => (
                    <a
                      key={linkIdx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/80 text-sm font-medium transition-colors"
                    >
                      {link.label} <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ))}
                  {res.url && (
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/80 text-sm font-medium transition-colors"
                    >
                      {res.linkLabel || "Visit"} <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Community-submitted approved businesses for current subcategory */}
        {(() => {
          const currentSubId = activeNestedSubcategory || activeSubcategory;
          if (!currentSubId) return null;
          const communityListings = (approvedSubmissions || []).filter(
            (s) => s.topicId === topicId && s.subcategoryId === currentSubId
          );
          if (communityListings.length === 0) return null;
          return (
            <div className="mb-10 space-y-3" data-testid="community-submissions">
              <h2 className="font-display text-lg font-bold text-foreground mb-3">
                Community Additions
              </h2>
              {communityListings.map((sub) => (
                <div
                  key={sub.id}
                  className="relative bg-card border border-border rounded-2xl p-4 pr-14 flex flex-col sm:flex-row sm:items-center gap-3"
                >
                  <PinButton
                    item={{
                      id: `submission-${sub.id}`,
                      type: "submission",
                      name: sub.businessName,
                      description: sub.description ?? undefined,
                      phone: sub.phone ?? undefined,
                      address: sub.address ?? undefined,
                      url: sub.website ?? undefined,
                      topicId,
                      topicName: topic.name,
                      subcategoryName: selectedNestedSub?.name || selectedSub?.name,
                    }}
                    className="absolute top-3 right-3"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-bold text-foreground">{sub.businessName}</h3>
                    {sub.description && <p className="text-sm text-muted-foreground">{sub.description}</p>}
                    {sub.address && (
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <MapPin className="w-3.5 h-3.5 shrink-0" /> {sub.address}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    {sub.phone && (
                      <a href={`tel:${sub.phone}`} className="inline-flex items-center gap-1.5 text-sm text-primary font-medium hover:underline">
                        <Phone className="w-4 h-4" /> {sub.phone}
                      </a>
                    )}
                    {sub.website && (
                      <a href={sub.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/80 text-sm font-medium transition-colors">
                        Visit <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          );
        })()}

        <div className="relative max-w-md mb-8">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-muted-foreground" />
          </div>
          <input
            type="text"
            placeholder={`Search ${topic.name.toLowerCase()} resources...`}
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (e.target.value.trim()) setActiveSubcategory(null);
            }}
            data-testid="input-topic-search"
            className="block w-full pl-11 pr-4 py-2.5 rounded-xl border-2 border-border bg-card text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none text-sm"
          />
        </div>

        {(!displayResources || displayResources.length === 0) && (
          <>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-foreground">
                {selectedSub
                  ? selectedSub.name
                  : searchQuery.trim()
                    ? `Results for "${searchQuery}"`
                    : "All resources"}
              </h2>
              {(selectedSub || searchQuery.trim()) && (
                <button
                  onClick={() => {
                    setActiveSubcategory(null);
                    setSearchQuery("");
                  }}
                  className="text-sm text-primary font-medium hover:underline"
                  data-testid="button-show-all"
                >
                  Show all
                </button>
              )}
            </div>

            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-32 bg-card rounded-2xl border border-border animate-pulse"
                  />
                ))}
              </div>
            ) : relatedServices.length > 0 ? (
              <div className="space-y-4">
                {relatedServices.map((service) => (
                  <div
                    key={service.id}
                    data-testid={`card-service-${service.id}`}
                    className="relative bg-card border border-border rounded-2xl p-5"
                  >
                    <PinButton
                      item={{
                        id: `service-${service.id}`,
                        type: "service",
                        name: service.name,
                        description: service.description,
                        phone: service.phone ?? undefined,
                        url: service.officialLink ?? undefined,
                        topicId,
                        topicName: topic.name,
                      }}
                      className="absolute top-4 right-4"
                    />
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3 pr-10">
                      <div>
                        <h3 className="font-display font-bold text-lg text-foreground mb-1">
                          {service.name}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                      {service.officialLink && (
                        <a
                          href={service.officialLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-testid={`link-official-${service.id}`}
                          className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/80 text-sm font-medium transition-colors"
                        >
                          Visit <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-border/50">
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
                          <Mail className="w-4 h-4" /> {service.email}
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-card rounded-2xl border border-border border-dashed">
                <Search className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
                <p className="font-display font-bold text-foreground mb-1">
                  No resources found
                </p>
                <p className="text-sm text-muted-foreground">
                  Try a different subcategory or search term.
                </p>
              </div>
            )}
          </>
        )}

        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link
            href="/get-help"
            data-testid="link-get-help"
            className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-primary text-primary-foreground font-semibold text-base"
          >
            Get Help
          </Link>
          <Link
            href="/get-help"
            data-testid="link-not-sure"
            className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-2xl border-2 border-border bg-card text-foreground font-semibold text-base hover:bg-muted transition-colors"
          >
            <HelpCircle className="w-5 h-5 text-muted-foreground" />
            Not sure where to start?
          </Link>
        </div>

        <div className="mt-6 flex items-center justify-center gap-3 py-4 px-5 rounded-2xl bg-muted/40 border border-dashed border-border">
          <PlusCircle className="w-5 h-5 text-muted-foreground shrink-0" />
          <p className="text-sm text-muted-foreground">
            Know a local business that should be listed here?{" "}
            <Link
              href="/submit-business"
              data-testid="link-submit-business"
              className="text-primary font-semibold hover:underline"
            >
              Submit it for review
            </Link>
          </p>
        </div>
      </div>
    </Shell>
  );
}
