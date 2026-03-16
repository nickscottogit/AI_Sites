import { useState } from "react";
import { Shell } from "@/components/layout/Shell";
import { useSubmitBusiness } from "@/hooks/use-submissions";
import { TOPICS } from "@/data/topics";
import { Building2, CheckCircle2 } from "lucide-react";

export default function SubmitBusiness() {
  const { mutate, isPending } = useSubmitBusiness();
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState({
    businessName: "",
    topicId: "",
    subcategoryId: "",
    address: "",
    phone: "",
    website: "",
    description: "",
    contactName: "",
    contactEmail: "",
  });

  const selectedTopic = TOPICS.find((t) => t.id === form.topicId);
  const subcategories = selectedTopic?.subcategories || [];

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
      ...(field === "topicId" ? { subcategoryId: "" } : {}),
    }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.businessName.trim()) newErrors.businessName = "Business name is required";
    if (!form.topicId) newErrors.topicId = "Please select a category";
    if (!form.subcategoryId) newErrors.subcategoryId = "Please select a subcategory";
    if (!form.contactName.trim()) newErrors.contactName = "Your name is required";
    if (!form.contactEmail.trim()) newErrors.contactEmail = "Your email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contactEmail))
      newErrors.contactEmail = "Please enter a valid email";
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    mutate(form, {
      onSuccess: () => setSubmitted(true),
      onError: () =>
        setErrors({ submit: "Something went wrong. Please try again." }),
    });
  };

  if (submitted) {
    return (
      <Shell>
        <div className="mx-auto max-w-xl px-4 py-24 text-center">
          <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground mb-3">
            Submission Received!
          </h1>
          <p className="text-muted-foreground text-lg mb-8">
            Thank you for submitting <strong>{form.businessName}</strong>. Our team will review it and add it to the directory if approved.
          </p>
          <button
            onClick={() => {
              setSubmitted(false);
              setForm({
                businessName: "",
                topicId: "",
                subcategoryId: "",
                address: "",
                phone: "",
                website: "",
                description: "",
                contactName: "",
                contactEmail: "",
              });
            }}
            className="px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-primary/90 transition-colors"
            data-testid="button-submit-another"
          >
            Submit Another Business
          </button>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      <div className="bg-muted/30 border-b border-border py-10 md:py-12">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="flex items-center gap-4 mb-3">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Building2 className="w-6 h-6" />
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Submit Your Business
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Know a local business that should be in our directory? Submit it below and we'll review it for inclusion.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-4 sm:px-6 py-10">
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>

          {/* Business Info */}
          <div className="bg-card border border-border rounded-2xl p-6 space-y-5">
            <h2 className="font-display font-bold text-lg text-foreground">Business Information</h2>

            <div>
              <label className="block text-sm font-semibold mb-1.5">
                Business Name <span className="text-red-500">*</span>
              </label>
              <input
                value={form.businessName}
                onChange={(e) => handleChange("businessName", e.target.value)}
                placeholder="e.g. Cambridge Auto Repair"
                className={`w-full px-4 py-3 rounded-xl border bg-background outline-none transition-colors ${
                  errors.businessName
                    ? "border-red-400 focus:border-red-500"
                    : "border-border focus:border-primary focus:ring-2 focus:ring-primary/20"
                }`}
                data-testid="input-business-name"
              />
              {errors.businessName && (
                <p className="text-red-500 text-sm mt-1">{errors.businessName}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1.5">
                  Category <span className="text-red-500">*</span>
                </label>
                <select
                  value={form.topicId}
                  onChange={(e) => handleChange("topicId", e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl border bg-background outline-none transition-colors ${
                    errors.topicId
                      ? "border-red-400 focus:border-red-500"
                      : "border-border focus:border-primary"
                  }`}
                  data-testid="select-topic"
                >
                  <option value="">Select a category...</option>
                  {TOPICS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
                {errors.topicId && (
                  <p className="text-red-500 text-sm mt-1">{errors.topicId}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1.5">
                  Subcategory <span className="text-red-500">*</span>
                </label>
                <select
                  value={form.subcategoryId}
                  onChange={(e) => handleChange("subcategoryId", e.target.value)}
                  disabled={!form.topicId}
                  className={`w-full px-4 py-3 rounded-xl border bg-background outline-none transition-colors disabled:opacity-50 ${
                    errors.subcategoryId
                      ? "border-red-400 focus:border-red-500"
                      : "border-border focus:border-primary"
                  }`}
                  data-testid="select-subcategory"
                >
                  <option value="">Select a subcategory...</option>
                  {subcategories.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
                {errors.subcategoryId && (
                  <p className="text-red-500 text-sm mt-1">{errors.subcategoryId}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1.5">Address</label>
              <input
                value={form.address}
                onChange={(e) => handleChange("address", e.target.value)}
                placeholder="e.g. 123 Main St, Cambridge, MD"
                className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
                data-testid="input-address"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1.5">Phone Number</label>
                <input
                  value={form.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  placeholder="e.g. 410-555-1234"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
                  data-testid="input-phone"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1.5">Website</label>
                <input
                  value={form.website}
                  onChange={(e) => handleChange("website", e.target.value)}
                  placeholder="e.g. https://example.com"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
                  data-testid="input-website"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1.5">
                Brief Description <span className="text-muted-foreground font-normal">(optional)</span>
              </label>
              <textarea
                value={form.description}
                onChange={(e) => handleChange("description", e.target.value)}
                placeholder="What does this business offer?"
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors resize-none"
                data-testid="input-description"
              />
            </div>
          </div>

          {/* Your Info */}
          <div className="bg-card border border-border rounded-2xl p-6 space-y-5">
            <h2 className="font-display font-bold text-lg text-foreground">Your Contact Info</h2>
            <p className="text-sm text-muted-foreground -mt-2">
              We won't publish this — it's only used if we need to follow up with you.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1.5">
                  Your Name <span className="text-red-500">*</span>
                </label>
                <input
                  value={form.contactName}
                  onChange={(e) => handleChange("contactName", e.target.value)}
                  placeholder="Your full name"
                  className={`w-full px-4 py-3 rounded-xl border bg-background outline-none transition-colors ${
                    errors.contactName
                      ? "border-red-400 focus:border-red-500"
                      : "border-border focus:border-primary focus:ring-2 focus:ring-primary/20"
                  }`}
                  data-testid="input-contact-name"
                />
                {errors.contactName && (
                  <p className="text-red-500 text-sm mt-1">{errors.contactName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1.5">
                  Your Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={form.contactEmail}
                  onChange={(e) => handleChange("contactEmail", e.target.value)}
                  placeholder="your@email.com"
                  className={`w-full px-4 py-3 rounded-xl border bg-background outline-none transition-colors ${
                    errors.contactEmail
                      ? "border-red-400 focus:border-red-500"
                      : "border-border focus:border-primary focus:ring-2 focus:ring-primary/20"
                  }`}
                  data-testid="input-contact-email"
                />
                {errors.contactEmail && (
                  <p className="text-red-500 text-sm mt-1">{errors.contactEmail}</p>
                )}
              </div>
            </div>
          </div>

          {errors.submit && (
            <p className="text-red-500 text-sm text-center">{errors.submit}</p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full py-4 bg-primary text-primary-foreground font-bold text-base rounded-xl hover:bg-primary/90 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
            data-testid="button-submit"
          >
            {isPending && (
              <div className="w-5 h-5 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" />
            )}
            {isPending ? "Submitting..." : "Submit for Review"}
          </button>
        </form>
      </div>
    </Shell>
  );
}
