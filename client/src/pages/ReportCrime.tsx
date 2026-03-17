import { useState } from "react";
import { Link } from "wouter";
import { Shell } from "@/components/layout/Shell";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertCrimeReportSchema, CRIME_TYPES } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Shield, CheckCircle2, ArrowRight, AlertTriangle, Phone } from "lucide-react";

export default function ReportCrime() {
  const [submitted, setSubmitted] = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(false);

  const form = useForm({
    resolver: zodResolver(insertCrimeReportSchema),
    defaultValues: {
      reporterName: "",
      reporterEmail: "",
      reporterPhone: "",
      anonymous: false,
      crimeType: "",
      description: "",
      location: "",
      dateOccurred: "",
      timeOccurred: "",
      suspectsDescription: "",
      vehicleDescription: "",
      witnessInfo: "",
      evidenceNotes: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/crime-reports", data);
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
          <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-report-submitted">
            Report Submitted
          </h1>
          <p className="text-lg text-muted-foreground mb-2">
            Your crime report has been recorded and will be forwarded to the appropriate authorities.
          </p>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            If this is an emergency, please call <strong>911</strong> immediately.
          </p>

          <div className="bg-card border border-border rounded-3xl p-8 mb-8">
            <h2 className="font-display text-xl font-bold text-foreground mb-4">What happens next?</h2>
            <ul className="space-y-3 text-left max-w-md mx-auto">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-muted-foreground">Your report is reviewed by Cambridge Connect staff</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-muted-foreground">Relevant information is forwarded to the Cambridge Police Department</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-muted-foreground">If you provided contact info, you may be contacted for follow-up</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/services/safety"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors"
              data-testid="link-safety-resources"
            >
              Safety Resources <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => setSubmitted(false)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl border border-border text-foreground font-bold hover:bg-accent transition-colors"
              data-testid="button-submit-another"
            >
              Submit Another Report
            </button>
          </div>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      <div className="mx-auto max-w-2xl px-4 sm:px-6 py-12 md:py-16">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2" data-testid="text-page-title">
            Report a Crime
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Submit a non-emergency crime report to help keep Cambridge safe. All reports are forwarded to local law enforcement.
          </p>
        </div>

        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 mb-8">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-amber-800 dark:text-amber-300 text-sm">For emergencies, call 911</p>
              <p className="text-amber-700 dark:text-amber-400 text-sm mt-1">
                This form is for <strong>non-emergency</strong> reports only. If someone is in immediate danger,
                call <strong>911</strong> or the Cambridge Police at{" "}
                <a href="tel:410-228-3333" className="underline font-semibold" data-testid="link-police-phone">410-228-3333</a>.
              </p>
            </div>
          </div>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="bg-card border border-border rounded-3xl p-6 space-y-5">
              <h2 className="font-display text-lg font-bold text-foreground flex items-center gap-2">
                <Phone className="w-5 h-5 text-muted-foreground" />
                Your Information
              </h2>

              <div className="flex items-center gap-3 bg-muted/50 rounded-2xl px-4 py-3">
                <input
                  type="checkbox"
                  id="anonymous"
                  checked={isAnonymous}
                  onChange={(e) => {
                    setIsAnonymous(e.target.checked);
                    form.setValue("anonymous", e.target.checked);
                    if (e.target.checked) {
                      form.setValue("reporterName", "");
                      form.setValue("reporterEmail", "");
                      form.setValue("reporterPhone", "");
                    }
                  }}
                  className="w-4 h-4 rounded border-border"
                  data-testid="input-anonymous"
                />
                <label htmlFor="anonymous" className="text-sm text-foreground font-medium cursor-pointer">
                  Submit anonymously
                </label>
              </div>

              {!isAnonymous && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="reporterName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <input
                            {...field}
                            className="flex w-full rounded-xl border border-input bg-background px-4 py-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            placeholder="Your name"
                            data-testid="input-reporter-name"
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
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <input
                            {...field}
                            type="email"
                            className="flex w-full rounded-xl border border-input bg-background px-4 py-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            placeholder="your@email.com"
                            data-testid="input-reporter-email"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="reporterPhone"
                    render={({ field }) => (
                      <FormItem className="sm:col-span-2">
                        <FormLabel>Phone</FormLabel>
                        <FormControl>
                          <input
                            {...field}
                            type="tel"
                            className="flex w-full rounded-xl border border-input bg-background px-4 py-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            placeholder="(410) 555-0123"
                            data-testid="input-reporter-phone"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}
            </div>

            <div className="bg-card border border-border rounded-3xl p-6 space-y-5">
              <h2 className="font-display text-lg font-bold text-foreground flex items-center gap-2">
                <Shield className="w-5 h-5 text-muted-foreground" />
                Incident Details
              </h2>

              <FormField
                control={form.control}
                name="crimeType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Type of Crime *</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="rounded-xl" data-testid="select-crime-type">
                          <SelectValue placeholder="Select a crime type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {CRIME_TYPES.map((type) => (
                          <SelectItem key={type} value={type} data-testid={`option-crime-${type.toLowerCase().replace(/\s+/g, "-")}`}>
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What happened? *</FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        rows={4}
                        placeholder="Describe the incident in as much detail as possible..."
                        className="rounded-xl resize-none"
                        data-testid="input-description"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Location</FormLabel>
                    <FormControl>
                      <input
                        {...field}
                        className="flex w-full rounded-xl border border-input bg-background px-4 py-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        placeholder="Street address, intersection, or landmark"
                        data-testid="input-location"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="dateOccurred"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Date of Incident</FormLabel>
                      <FormControl>
                        <input
                          {...field}
                          type="date"
                          className="flex w-full rounded-xl border border-input bg-background px-4 py-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          data-testid="input-date"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="timeOccurred"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Approximate Time</FormLabel>
                      <FormControl>
                        <input
                          {...field}
                          type="time"
                          className="flex w-full rounded-xl border border-input bg-background px-4 py-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          data-testid="input-time"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <div className="bg-card border border-border rounded-3xl p-6 space-y-5">
              <h2 className="font-display text-lg font-bold text-foreground">Additional Details</h2>
              <p className="text-sm text-muted-foreground -mt-3">
                Any extra information can help. Fill in what you can.
              </p>

              <FormField
                control={form.control}
                name="suspectsDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Suspect Description</FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        rows={2}
                        placeholder="Physical description, clothing, distinguishing features..."
                        className="rounded-xl resize-none"
                        data-testid="input-suspects"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="vehicleDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Vehicle Description</FormLabel>
                    <FormControl>
                      <input
                        {...field}
                        className="flex w-full rounded-xl border border-input bg-background px-4 py-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        placeholder="Make, model, color, license plate..."
                        data-testid="input-vehicle"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="witnessInfo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Witness Information</FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        rows={2}
                        placeholder="Names or descriptions of any witnesses..."
                        className="rounded-xl resize-none"
                        data-testid="input-witnesses"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="evidenceNotes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Evidence Notes</FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        rows={2}
                        placeholder="Security cameras, photos, or any other evidence..."
                        className="rounded-xl resize-none"
                        data-testid="input-evidence"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-2xl p-4">
              <p className="text-blue-800 dark:text-blue-300 text-sm">
                <strong>Privacy Notice:</strong> This report is shared with Cambridge Connect staff and may be forwarded to the Cambridge Police Department. Your information will not be shared publicly. Cambridge Connect is not an official government website.
              </p>
            </div>

            <button
              type="submit"
              disabled={mutation.isPending}
              className="w-full py-4 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-bold text-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              data-testid="button-submit-report"
            >
              {mutation.isPending ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Shield className="w-5 h-5" />
                  Submit Crime Report
                </>
              )}
            </button>

            {mutation.isError && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-4 text-red-800 dark:text-red-300 text-sm" data-testid="text-error">
                Something went wrong submitting your report. Please try again or call the Cambridge Police directly at 410-228-3333.
              </div>
            )}
          </form>
        </Form>
      </div>
    </Shell>
  );
}
