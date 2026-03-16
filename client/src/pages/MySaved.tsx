import { Link } from "wouter";
import { Shell } from "@/components/layout/Shell";
import { usePinned } from "@/context/pinned-context";
import {
  Bookmark,
  Trash2,
  ArrowRight,
  Phone,
  ExternalLink,
  MapPin,
  LayoutGrid,
} from "lucide-react";

const TYPE_LABELS: Record<string, string> = {
  topic: "Topics",
  resource: "Quick Links",
  service: "Services",
  submission: "Community Additions",
};

export default function MySaved() {
  const { pinned, remove } = usePinned();

  const grouped = pinned.reduce<Record<string, typeof pinned>>((acc, item) => {
    const key = item.type;
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});

  const order = ["topic", "resource", "service", "submission"];

  return (
    <Shell>
      <div className="bg-muted/30 border-b border-border py-10 md:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary shrink-0">
              <Bookmark className="w-6 h-6" />
            </div>
            <h1
              className="font-display text-3xl md:text-4xl font-bold text-foreground"
              data-testid="text-my-saved-title"
            >
              My Saved
            </h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Your personal collection of saved resources and services.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        {pinned.length === 0 ? (
          <div className="text-center py-20 bg-card rounded-3xl border border-dashed border-border">
            <Bookmark className="w-14 h-14 text-muted-foreground/25 mx-auto mb-4" />
            <h2 className="font-display text-xl font-bold text-foreground mb-2">
              Nothing saved yet
            </h2>
            <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
              Hit the bookmark icon on any tile, resource, or service to save it here for quick access.
            </p>
            <Link
              href="/services"
              data-testid="link-browse-services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold"
            >
              Browse Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="space-y-10">
            {order.map((type) => {
              const items = grouped[type];
              if (!items || items.length === 0) return null;
              return (
                <section key={type} data-testid={`section-${type}`}>
                  <div className="flex items-center gap-2 mb-4">
                    <LayoutGrid className="w-4 h-4 text-muted-foreground" />
                    <h2 className="font-display text-lg font-bold text-foreground">
                      {TYPE_LABELS[type] || type}
                    </h2>
                    <span className="text-xs font-semibold bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
                      {items.length}
                    </span>
                  </div>

                  {type === "topic" ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {items.map((item) => (
                        <div
                          key={item.id}
                          data-testid={`saved-card-${item.id}`}
                          className="group relative bg-card border border-border rounded-2xl p-4 flex flex-col gap-2"
                        >
                          <Link
                            href={`/services/${item.topicId}`}
                            className="font-display font-bold text-base text-foreground hover:text-primary transition-colors"
                          >
                            {item.name}
                          </Link>
                          {item.description && (
                            <p className="text-xs text-muted-foreground line-clamp-2">
                              {item.description}
                            </p>
                          )}
                          <Link
                            href={`/services/${item.topicId}`}
                            className="mt-auto inline-flex items-center gap-1 text-xs text-primary font-medium hover:underline"
                          >
                            Browse <ArrowRight className="w-3 h-3" />
                          </Link>
                          <button
                            onClick={() => remove(item.id)}
                            data-testid={`remove-${item.id}`}
                            title="Remove"
                            className="absolute top-2.5 right-2.5 p-1 rounded-lg text-muted-foreground/50 hover:text-red-500 hover:bg-red-50 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div
                          key={item.id}
                          data-testid={`saved-card-${item.id}`}
                          className="relative bg-card border border-border rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center gap-3 pr-12"
                        >
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start gap-2 flex-wrap mb-1">
                              <h3 className="font-display font-bold text-foreground">
                                {item.name}
                              </h3>
                              {item.topicName && (
                                <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full font-medium">
                                  {item.topicName}
                                </span>
                              )}
                              {item.subcategoryName && (
                                <span className="text-xs bg-muted/60 text-muted-foreground px-2 py-0.5 rounded-full">
                                  {item.subcategoryName}
                                </span>
                              )}
                            </div>
                            {item.description && (
                              <p className="text-sm text-muted-foreground line-clamp-2">
                                {item.description}
                              </p>
                            )}
                            {item.address && (
                              <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                                <MapPin className="w-3.5 h-3.5 shrink-0" />{" "}
                                {item.address}
                              </p>
                            )}
                          </div>
                          <div className="flex flex-wrap items-center gap-3 shrink-0">
                            {item.phone && (
                              <a
                                href={`tel:${item.phone}`}
                                className="inline-flex items-center gap-1.5 text-sm text-primary font-medium hover:underline"
                              >
                                <Phone className="w-4 h-4" /> {item.phone}
                              </a>
                            )}
                            {item.links?.map((link, i) => (
                              <a
                                key={i}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/80 text-sm font-medium transition-colors"
                              >
                                {link.label} <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            ))}
                            {item.url && (
                              <a
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/80 text-sm font-medium transition-colors"
                              >
                                Visit <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                          <button
                            onClick={() => remove(item.id)}
                            data-testid={`remove-${item.id}`}
                            title="Remove"
                            className="absolute top-3 right-3 p-1.5 rounded-lg text-muted-foreground/50 hover:text-red-500 hover:bg-red-50 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              );
            })}

            <div className="pt-4 border-t border-border flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {pinned.length} saved item{pinned.length !== 1 ? "s" : ""}
              </p>
              <Link
                href="/services"
                className="text-sm text-primary font-medium hover:underline inline-flex items-center gap-1"
              >
                Browse more <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </Shell>
  );
}
