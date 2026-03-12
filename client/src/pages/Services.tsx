import { useState, useMemo } from "react";
import { Link } from "wouter";
import { Shell } from "@/components/layout/Shell";
import { useServices } from "@/hooks/use-services";
import { CATEGORY_LABELS, type Category } from "@shared/schema";
import { Search, ExternalLink, MapPin, Phone, Mail, FolderOpen } from "lucide-react";
import { motion } from "framer-motion";

export default function Services() {
  const { data: services, isLoading } = useServices();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category | "all">("all");

  const filteredServices = useMemo(() => {
    if (!services) return [];
    return services.filter((service) => {
      const matchesCategory = activeCategory === "all" || service.category === activeCategory;
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = 
        service.name.toLowerCase().includes(searchLower) ||
        service.description.toLowerCase().includes(searchLower) ||
        (service.tags && service.tags.some(t => t.toLowerCase().includes(searchLower)));
      
      return matchesCategory && matchesSearch;
    });
  }, [services, searchQuery, activeCategory]);

  return (
    <Shell>
      <div className="bg-muted/30 border-b border-border py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl font-bold text-foreground mb-4">Service Directory</h1>
            <p className="text-lg text-muted-foreground mb-8">
              Find official links, contact numbers, and resources for Cambridge residents.
            </p>
            
            <div className="relative relative max-w-2xl">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-muted-foreground" />
              </div>
              <input
                type="text"
                placeholder="Search for permits, bills, reporting..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-11 pr-4 py-4 rounded-2xl border-2 border-border bg-card text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-lg shadow-sm"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* Sidebar Filters */}
          <div className="w-full md:w-64 shrink-0 md:sticky md:top-24 space-y-2">
            <h3 className="font-display font-semibold text-lg text-foreground mb-4 px-2">Categories</h3>
            <button
              onClick={() => setActiveCategory("all")}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                activeCategory === "all" 
                  ? "bg-primary text-primary-foreground shadow-md" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              All Services
            </button>
            {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setActiveCategory(key as Category)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  activeCategory === key 
                    ? "bg-primary text-primary-foreground shadow-md" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Results Grid */}
          <div className="flex-1 w-full">
            {isLoading ? (
              <div className="space-y-6">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-full h-48 bg-card rounded-2xl border border-border animate-pulse" />
                ))}
              </div>
            ) : filteredServices.length > 0 ? (
              <div className="space-y-6">
                {filteredServices.map((service, i) => (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    key={service.id}
                    className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                      <div>
                        <span className="inline-block px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs font-semibold mb-3">
                          {CATEGORY_LABELS[service.category as Category]}
                        </span>
                        <h3 className="font-display font-bold text-xl text-foreground mb-2">{service.name}</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                      
                      {service.officialLink && (
                        <a 
                          href={service.officialLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary/80 text-sm font-medium transition-colors"
                        >
                          Official Link <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-6 border-t border-border/50">
                      <div>
                        <h4 className="text-xs font-bold text-foreground uppercase tracking-wider mb-2">Who it's for</h4>
                        <p className="text-sm text-muted-foreground">{service.whoItIsFor}</p>
                      </div>
                      
                      {(service.phone || service.email) && (
                        <div>
                          <h4 className="text-xs font-bold text-foreground uppercase tracking-wider mb-2">Contact</h4>
                          <div className="space-y-1">
                            {service.phone && (
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Phone className="w-4 h-4 text-primary" /> {service.phone}
                              </div>
                            )}
                            {service.email && (
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Mail className="w-4 h-4 text-primary" /> {service.email}
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-card rounded-2xl border border-border border-dashed">
                <FolderOpen className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="font-display text-xl font-bold text-foreground mb-2">No services found</h3>
                <p className="text-muted-foreground">Try adjusting your search or category filter.</p>
                <button 
                  onClick={() => { setSearchQuery(""); setActiveCategory("all"); }}
                  className="mt-6 text-primary font-medium hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Shell>
  );
}
