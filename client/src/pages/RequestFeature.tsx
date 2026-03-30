import { useState } from "react";
import { Link, useSearch } from "wouter";
import { Shell } from "@/components/layout/Shell";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Lightbulb, ArrowRight, CheckCircle2, Send } from "lucide-react";

export default function RequestFeature() {
  const searchString = useSearch();
  const params = new URLSearchParams(searchString);
  const prefillSearch = params.get("q") || "";

  const [submitted, setSubmitted] = useState(false);
  const [request, setRequest] = useState(prefillSearch);

  const mutation = useMutation({
    mutationFn: async (text: string) => {
      const res = await apiRequest("POST", "/api/feature-request", { request: text });
      return res.json();
    },
    onSuccess: () => {
      setSubmitted(true);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!request.trim()) return;
    mutation.mutate(request.trim());
  };

  if (submitted) {
    return (
      <Shell>
        <div className="mx-auto max-w-2xl px-4 sm:px-6 py-12 md:py-16 text-center">
          <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="heading-request-success">
            Got it!
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
            We'll work on getting this added as soon as possible.
          </p>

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
                setRequest("");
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
            What were you looking for? We will ensure it is added ASAP.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <textarea
              value={request}
              onChange={(e) => setRequest(e.target.value)}
              placeholder="Describe what you were looking for or what you'd like to see on Cambridge Connect..."
              rows={5}
              className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-card text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none text-base resize-none"
              data-testid="input-request"
            />
            {request.trim().length === 0 && mutation.isError && (
              <p className="text-sm text-red-500 mt-1">Please describe what you're looking for.</p>
            )}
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
            disabled={mutation.isPending || !request.trim()}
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
            href="/"
            className="text-center px-6 py-3 rounded-2xl border-2 border-border bg-card text-foreground font-semibold hover:bg-muted transition-colors"
            data-testid="link-home"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </Shell>
  );
}
