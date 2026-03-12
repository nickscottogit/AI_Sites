import { useParams, Link } from "wouter";
import { Shell } from "@/components/layout/Shell";
import { useServices } from "@/hooks/use-services";
import { CATEGORY_LABELS, type Category } from "@shared/schema";
import { ArrowLeft, ExternalLink } from "lucide-react";

export default function CategoryDetail() {
  const params = useParams();
  const categoryId = params.category as Category;
  const { data: services, isLoading } = useServices();

  const isValidCategory = Object.keys(CATEGORY_LABELS).includes(categoryId);
  const categoryServices = services?.filter(s => s.category === categoryId) || [];

  if (!isValidCategory) {
    return (
      <Shell>
        <div className="py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Category not found</h1>
          <Link href="/services" className="text-primary hover:underline">Back to Services</Link>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      <div className="bg-primary/5 border-b border-border py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            {CATEGORY_LABELS[categoryId]}
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Review the available resources below. If you can't find exactly what you need, use our intake form to get guided help.
          </p>
          <Link 
            href={`/get-help?category=${categoryId}`}
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-md shadow-primary/20 hover:-translate-y-0.5 transition-all"
          >
            Get Help with {CATEGORY_LABELS[categoryId]}
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-display text-2xl font-bold mb-8">Available Resources</h2>
        
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2].map(i => (
              <div key={i} className="w-full h-32 bg-card rounded-2xl border border-border animate-pulse" />
            ))}
          </div>
        ) : categoryServices.length > 0 ? (
          <div className="space-y-6">
            {categoryServices.map((service) => (
              <div key={service.id} className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                <h3 className="font-display font-bold text-xl text-foreground mb-2">{service.name}</h3>
                <p className="text-muted-foreground mb-4">{service.description}</p>
                {service.officialLink && (
                  <a 
                    href={service.officialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
                  >
                    Go to official resource <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-card border border-border rounded-2xl p-8 text-center">
            <p className="text-muted-foreground">No specific resources listed for this category yet.</p>
            <p className="mt-2 font-medium">Please use the "Get Help" button above to submit a request.</p>
          </div>
        )}
      </div>
    </Shell>
  );
}
