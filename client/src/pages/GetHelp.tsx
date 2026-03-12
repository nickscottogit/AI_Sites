import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Shell } from "@/components/layout/Shell";
import { useCreateRequest } from "@/hooks/use-requests";
import { insertRequestSchema, CATEGORY_LABELS, type Category } from "@shared/schema";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import type { z } from "zod";

type FormData = z.infer<typeof insertRequestSchema>;

export default function GetHelp() {
  const [, setLocation] = useLocation();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { mutate, isPending, error } = useCreateRequest();

  // Read initial category from URL if present
  const defaultCategory = typeof window !== 'undefined' 
    ? new URLSearchParams(window.location.search).get("category") as Category 
    : undefined;

  const form = useForm<FormData>({
    resolver: zodResolver(insertRequestSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      streetNeighborhood: "",
      category: (defaultCategory && Object.keys(CATEGORY_LABELS).includes(defaultCategory)) ? defaultCategory : undefined,
      description: "",
      preferredContact: "email",
      wantsCallback: false,
      urgencyLevel: "medium",
      consentGiven: false,
    },
  });

  const onSubmit = (data: FormData) => {
    mutate(data, {
      onSuccess: () => {
        setIsSubmitted(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  };

  if (isSubmitted) {
    return (
      <Shell>
        <div className="flex-1 flex items-center justify-center py-20 px-4">
          <div className="max-w-md w-full bg-card border border-border rounded-3xl p-8 md:p-12 text-center shadow-xl">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h1 className="font-display text-3xl font-bold text-foreground mb-4">Request Submitted</h1>
            <p className="text-muted-foreground text-lg mb-8">
              Thank you for reaching out. We have received your request and will direct it to the right person. 
              We'll be in touch using your preferred contact method.
            </p>
            <div className="space-y-3">
              <button 
                onClick={() => {
                  form.reset();
                  setIsSubmitted(false);
                }}
                className="w-full py-3 px-4 rounded-xl border-2 border-border font-semibold hover:bg-muted transition-colors"
              >
                Submit Another Request
              </button>
              <button 
                onClick={() => setLocation("/")}
                className="w-full py-3 px-4 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
              >
                Return Home
              </button>
            </div>
          </div>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      <div className="bg-primary/5 border-b border-border py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-4xl font-bold text-foreground mb-4">Get Help Form</h1>
          <p className="text-lg text-muted-foreground">
            Fill out this simple form and we'll point you to the exact resource or person you need in Cambridge.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="bg-card border border-border rounded-3xl p-6 md:p-10 shadow-sm">
          {error && (
            <div className="mb-8 p-4 bg-destructive/10 border border-destructive/20 text-destructive rounded-xl flex items-start gap-3">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <p className="text-sm font-medium">{error.message || "Something went wrong. Please try again."}</p>
            </div>
          )}

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {/* Contact Info Section */}
            <div className="space-y-6">
              <h2 className="font-display text-xl font-bold border-b border-border pb-2">Your Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground">Full Name *</label>
                  <input 
                    {...form.register("fullName")}
                    className="w-full p-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                    placeholder="Jane Doe"
                  />
                  {form.formState.errors.fullName && <p className="text-destructive text-sm font-medium">{form.formState.errors.fullName.message}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground">Phone Number *</label>
                  <input 
                    {...form.register("phone")}
                    className="w-full p-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                    placeholder="(410) 555-0123"
                  />
                  {form.formState.errors.phone && <p className="text-destructive text-sm font-medium">{form.formState.errors.phone.message}</p>}
                </div>

                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-bold text-foreground">Email Address *</label>
                  <input 
                    type="email"
                    {...form.register("email")}
                    className="w-full p-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                    placeholder="jane@example.com"
                  />
                  {form.formState.errors.email && <p className="text-destructive text-sm font-medium">{form.formState.errors.email.message}</p>}
                </div>

                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-bold text-foreground">Street / Neighborhood <span className="text-muted-foreground font-normal">(Optional)</span></label>
                  <input 
                    {...form.register("streetNeighborhood")}
                    className="w-full p-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                    placeholder="e.g. West End, High Street"
                  />
                </div>
              </div>
            </div>

            {/* Request Details Section */}
            <div className="space-y-6 pt-4">
              <h2 className="font-display text-xl font-bold border-b border-border pb-2">How can we help?</h2>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground">What category fits best? *</label>
                <select 
                  {...form.register("category")}
                  className="w-full p-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none appearance-none"
                >
                  <option value="">-- Select a category --</option>
                  {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                    <option key={key} value={key}>{label}</option>
                  ))}
                </select>
                {form.formState.errors.category && <p className="text-destructive text-sm font-medium">{form.formState.errors.category.message}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground">Describe what you need *</label>
                <textarea 
                  {...form.register("description")}
                  rows={5}
                  className="w-full p-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none resize-none"
                  placeholder="Tell us more about your situation so we can point you to the right place..."
                />
                {form.formState.errors.description && <p className="text-destructive text-sm font-medium">{form.formState.errors.description.message}</p>}
              </div>

              <div className="space-y-3">
                <label className="text-sm font-bold text-foreground">How urgent is this?</label>
                <div className="grid grid-cols-3 gap-3">
                  {(["low", "medium", "high"] as const).map((urgency) => (
                    <label 
                      key={urgency}
                      className={`cursor-pointer text-center px-4 py-3 border-2 rounded-xl transition-all ${
                        form.watch("urgencyLevel") === urgency 
                          ? "border-primary bg-primary/5 text-primary font-bold" 
                          : "border-border text-muted-foreground hover:bg-muted font-medium"
                      }`}
                    >
                      <input type="radio" value={urgency} {...form.register("urgencyLevel")} className="sr-only" />
                      <span className="capitalize">{urgency}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Preferences Section */}
            <div className="space-y-6 pt-4">
              <h2 className="font-display text-xl font-bold border-b border-border pb-2">Preferences</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground">Preferred Contact Method</label>
                  <select 
                    {...form.register("preferredContact")}
                    className="w-full p-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none appearance-none"
                  >
                    <option value="email">Email</option>
                    <option value="phone">Phone</option>
                    <option value="either">Either</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-foreground">Would you like a callback?</label>
                  <label className="flex items-center gap-3 p-3 border-2 border-border rounded-xl cursor-pointer hover:bg-muted transition-colors">
                    <input 
                      type="checkbox" 
                      {...form.register("wantsCallback")}
                      className="w-5 h-5 rounded border-border text-primary focus:ring-primary"
                    />
                    <span className="font-medium text-foreground">Yes, please call me</span>
                  </label>
                </div>
              </div>

              <div className="p-4 bg-muted/50 rounded-xl border border-border mt-6">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input 
                    type="checkbox" 
                    {...form.register("consentGiven")}
                    className="w-5 h-5 mt-0.5 rounded border-border text-primary focus:ring-primary"
                  />
                  <span className="text-sm text-foreground font-medium leading-relaxed">
                    I understand that Cambridge Help Desk is a local guide, not an official city government service. I consent to my information being reviewed to help direct me to the right resources. *
                  </span>
                </label>
                {form.formState.errors.consentGiven && <p className="text-destructive text-sm font-medium mt-2 ml-8">{form.formState.errors.consentGiven.message}</p>}
              </div>
            </div>

            <button 
              type="submit"
              disabled={isPending}
              className="w-full py-4 px-6 rounded-xl bg-primary text-primary-foreground font-bold text-lg shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 disabled:opacity-70 disabled:transform-none disabled:cursor-not-allowed transition-all duration-200 flex justify-center items-center gap-2"
            >
              {isPending ? (
                <><Loader2 className="w-6 h-6 animate-spin" /> Submitting...</>
              ) : (
                "Submit Request"
              )}
            </button>
          </form>
        </div>
      </div>
    </Shell>
  );
}
