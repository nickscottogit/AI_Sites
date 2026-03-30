import { useState } from "react";
import { Link, useSearch } from "wouter";
import { Shell } from "@/components/layout/Shell";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Lightbulb, ArrowRight, CheckCircle2, Send } from "lucide-react";
import { z } from "zod";

const requestSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Please enter a valid email"),
  requestType: z.string().min(1, "Please select a request type"),
  description: z.string().min(10, "Please describe your request in at least 10 characters"),
  searchTerm: z.string().optional(),
});

type RequestFormData = z.infer<typeof requestSchema>;

const REQUEST_TYPES = [
  { value: "missing-resource", label: "A resource or service I searched for isn't listed" },
  { value: "new-feature", label: "A new feature or tool I'd like to see on the site" },
  { value: "more-info", label: "More information about an existing topic" },
  { value: "incorrect-info", label: "Something listed is incorrect or outdated" },
  { value: "other", label: "Something else" },
];

export default function RequestFeature() {
  const searchString = useSearch();
  const params = new URLSearchParams(searchString);
  const prefillSearch = params.get("q") || "";

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof RequestFormData, string>>>({});

  const [formData, setFormData] = useState<RequestFormData>({
    name: "",
    email: "",
    requestType: "",
    description: "",
    searchTerm: prefillSearch,
  });

  const mutation = useMutation({
    mutationFn: async (data: RequestFormData) => {
      const res = await apiRequest("POST", "/api/feature-request", data);
      return res.json();
    },
    onSuccess: () => {
      setSubmitted(true);
    },
  });

  const handleChange = (field: keyof RequestFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = requestSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof RequestFormData, string>> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof RequestFormData;
        fieldErrors[field] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    mutation.mutate(result.data);
  };

  if (submitted) {
    return (
      <Shell>
        <div className="mx-auto max-w-2xl px-4 sm:px-6 py-12 md:py-16 text-center">
          <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Request Submitted!
          </h1>
          <p className="text-lg text-muted-foreground mb-2">
            Thanks for helping us improve Cambridge Connect.
          </p>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            We review every request and work to add the resources our community needs most.
          </p>

          <div className="bg-card border border-border rounded-3xl p-8 mb-8">
            <h2 className="font-display text-xl font-bold text-foreground mb-4">What happens next?</h2>
            <ul className="space-y-3 text-left max-w-md mx-auto">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-muted-foreground">We review your request</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-muted-foreground">We research and verify the information</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-muted-foreground">The content gets added to the site</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors"
              data-testid="link-back-home"
            >
              Back to Home <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({ name: "", email: "", requestType: "", description: "", searchTerm: "" });
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl border-2 border-border bg-card text-foreground font-semibold hover:bg-muted transition-colors"
              data-testid="button-submit-another"
            >
              Submit Another Request
            </button>
          </div>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      <div className="mx-auto max-w-2xl px-4 sm:px-6 py-10 md:py-14">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <Lightbulb className="w-8 h-8 text-primary" />
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground" data-testid="heading-request-feature">
              Request Content or Feature
            </h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Can't find what you're looking for? Let us know what resources, services, or features you'd like to see on Cambridge Connect.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-base font-semibold text-foreground mb-2">Your Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="e.g. John Smith"
              className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-card text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none text-base"
              data-testid="input-name"
            />
            {errors.name && <p className="text-sm text-red-500 mt-1" data-testid="error-name">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-base font-semibold text-foreground mb-2">Your Email *</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="e.g. john@example.com"
              className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-card text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none text-base"
              data-testid="input-email"
            />
            {errors.email && <p className="text-sm text-red-500 mt-1" data-testid="error-email">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-base font-semibold text-foreground mb-2">What type of request is this? *</label>
            <select
              value={formData.requestType}
              onChange={(e) => handleChange("requestType", e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-card text-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none text-base"
              data-testid="select-request-type"
            >
              <option value="">Select a type...</option>
              {REQUEST_TYPES.map(t => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
            {errors.requestType && <p className="text-sm text-red-500 mt-1" data-testid="error-request-type">{errors.requestType}</p>}
          </div>

          <div>
            <label className="block text-base font-semibold text-foreground mb-2">Describe your request *</label>
            <textarea
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
              placeholder="Tell us what you're looking for, why it would be helpful, and any details that could help us add it (names, addresses, websites, etc.)"
              rows={5}
              className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-card text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none text-base resize-none"
              data-testid="input-description"
            />
            {errors.description && <p className="text-sm text-red-500 mt-1" data-testid="error-description">{errors.description}</p>}
          </div>

          <div>
            <label className="block text-base font-semibold text-foreground mb-2">What did you search for? (optional)</label>
            <input
              type="text"
              value={formData.searchTerm}
              onChange={(e) => handleChange("searchTerm", e.target.value)}
              placeholder="e.g. plumber, childcare, tutoring"
              className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-card text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none text-base"
              data-testid="input-search-term"
            />
            <p className="text-xs text-muted-foreground mt-1">
              If you searched for something and didn't find it, let us know what you typed.
            </p>
          </div>

          {mutation.isError && (
            <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
              <p className="text-sm text-red-600 dark:text-red-400" data-testid="text-submit-error">
                Something went wrong. Please try again.
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={mutation.isPending}
            className="w-full py-4 rounded-2xl bg-primary text-primary-foreground font-bold text-base hover:bg-primary/90 transition-colors disabled:opacity-60 inline-flex items-center justify-center gap-2"
            data-testid="button-submit-request"
          >
            {mutation.isPending ? (
              "Submitting..."
            ) : (
              <>
                <Send className="w-4 h-4" />
                Submit Request
              </>
            )}
          </button>
        </form>

        <div className="mt-10 grid sm:grid-cols-2 gap-4">
          <Link
            href="/services"
            className="text-center px-6 py-3 rounded-2xl border-2 border-border bg-card text-foreground font-semibold hover:bg-muted transition-colors"
            data-testid="link-browse-services"
          >
            Browse Resources
          </Link>
          <Link
            href="/contact"
            className="text-center px-6 py-3 rounded-2xl border-2 border-border bg-card text-foreground font-semibold hover:bg-muted transition-colors"
            data-testid="link-contact"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </Shell>
  );
}
