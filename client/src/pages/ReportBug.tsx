import { useState } from "react";
import { Link } from "wouter";
import { Shell } from "@/components/layout/Shell";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertBugReportSchema } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Zap, ArrowRight, CheckCircle2 } from "lucide-react";

export default function ReportBug() {
  const [submitted, setSubmitted] = useState(false);
  const form = useForm({
    resolver: zodResolver(insertBugReportSchema),
    defaultValues: {
      title: "",
      description: "",
      severity: "medium",
      pageUrl: "",
      reporterEmail: "",
      reporterName: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data) => {
      const res = await apiRequest("POST", "/api/bugs", data);
      return res.json();
    },
    onSuccess: () => {
      setSubmitted(true);
      form.reset();
    },
  });

  const onSubmit = (data: any) => mutation.mutate(data);

  if (submitted) {
    return (
      <Shell>
        <div className="mx-auto max-w-2xl px-4 sm:px-6 py-12 md:py-16 text-center">
          <div className="text-6xl mb-6">🎉</div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Thanks for reporting!
          </h1>
          <p className="text-lg text-muted-foreground mb-2">
            Your bug report has been recorded and added to our tracking system.
          </p>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            You've earned <span className="font-bold text-primary">10+ points</span> toward the bug hunters leaderboard.
          </p>

          <div className="bg-card border border-border rounded-3xl p-8 mb-8">
            <h2 className="font-display text-xl font-bold text-foreground mb-4">What happens next?</h2>
            <ul className="space-y-3 text-left max-w-md mx-auto">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-muted-foreground">Our team reviews your report</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-muted-foreground">We confirm the issue and prioritize it</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-muted-foreground">The bug gets fixed (usually within 2 weeks)</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/bug-leaderboard"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors"
            >
              View Leaderboard <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => setSubmitted(false)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl border-2 border-border bg-card text-foreground font-semibold hover:bg-muted transition-colors"
            >
              Report Another Bug 🐛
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
            <Zap className="w-8 h-8 text-primary" />
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Report a Bug
            </h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Found something broken or confusing? Help us fix it and earn points on the leaderboard.
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-base font-semibold">Bug Title *</FormLabel>
                  <FormControl>
                    <input
                      {...field}
                      type="text"
                      placeholder="e.g. Search button doesn't work on mobile"
                      className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-card text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none text-base"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-base font-semibold">What happened? *</FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      placeholder="Describe the bug in detail. What were you doing? What did you expect vs what actually happened?"
                      rows={5}
                      className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-card text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none text-base resize-none"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="severity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-base font-semibold">How serious is it? *</FormLabel>
                  <FormControl>
                    <select
                      {...field}
                      className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-card text-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none text-base"
                    >
                      <option value="low">🐜 Low - Minor annoyance, site still works</option>
                      <option value="medium">🚨 Medium - Feature is broken</option>
                      <option value="critical">🔥 Critical - Site is broken or losing data</option>
                    </select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="pageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-base font-semibold">Which page? (optional)</FormLabel>
                  <FormControl>
                    <input
                      {...field}
                      type="url"
                      placeholder="e.g. https://cambridge-help-desk.com/services"
                      className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-card text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none text-base"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="border-t border-border pt-6">
              <p className="text-sm font-semibold text-foreground mb-4">Your info (optional)</p>
              <div className="grid sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="reporterName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium">Name</FormLabel>
                      <FormControl>
                        <input
                          {...field}
                          type="text"
                          placeholder="Your name (for leaderboard credit)"
                          className="w-full px-4 py-2.5 rounded-xl border-2 border-border bg-card text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none text-sm"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="reporterEmail"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium">Email</FormLabel>
                      <FormControl>
                        <input
                          {...field}
                          type="email"
                          placeholder="For follow-up (if needed)"
                          className="w-full px-4 py-2.5 rounded-xl border-2 border-border bg-card text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none text-sm"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                Leave both blank to submit anonymously. Your name will appear on the leaderboard if provided.
              </p>
            </div>

            <button
              type="submit"
              disabled={mutation.isPending}
              className="w-full py-4 rounded-2xl bg-primary text-primary-foreground font-bold text-base hover:bg-primary/90 transition-colors disabled:opacity-60"
            >
              {mutation.isPending ? "Submitting..." : "Submit Bug Report 🐛"}
            </button>
          </form>
        </Form>

        <div className="mt-10 grid sm:grid-cols-2 gap-4">
          <Link
            href="/bug-leaderboard"
            className="text-center px-6 py-3 rounded-2xl border-2 border-border bg-card text-foreground font-semibold hover:bg-muted transition-colors"
          >
            View Leaderboard
          </Link>
          <Link
            href="/services"
            className="text-center px-6 py-3 rounded-2xl border-2 border-border bg-card text-foreground font-semibold hover:bg-muted transition-colors"
          >
            Back to Services
          </Link>
        </div>
      </div>
    </Shell>
  );
}
