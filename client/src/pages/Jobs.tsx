import { useState } from "react";
import { Shell } from "@/components/layout/Shell";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertJobSchema, insertJobSeekerSchema, JOB_TYPES, type Job, type JobSeeker } from "@shared/schema";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Briefcase, Plus, Search, MapPin, DollarSign, Building2, Mail, Phone,
  ChevronDown, ChevronUp, X, CheckCircle2, Filter, User, Clock, Wrench,
  HandHelping, ExternalLink,
} from "lucide-react";

function JobCard({ job }: { job: Job }) {
  const [expanded, setExpanded] = useState(false);
  const postedDate = job.createdAt ? new Date(job.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "";

  return (
    <div className="bg-card border border-border rounded-2xl p-5 hover:border-primary/30 transition-colors" data-testid={`card-job-${job.id}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary" data-testid={`badge-type-${job.id}`}>
              {job.type}
            </span>
            {job.pay && (
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <DollarSign className="w-3 h-3" />
                {job.pay}
              </span>
            )}
          </div>
          <h3 className="font-display font-bold text-lg text-foreground" data-testid={`text-title-${job.id}`}>{job.title}</h3>
          <div className="flex items-center gap-3 mt-1 flex-wrap">
            <span className="flex items-center gap-1 text-sm text-muted-foreground">
              <Building2 className="w-3.5 h-3.5" />
              {job.company}
            </span>
            {job.location && (
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="w-3.5 h-3.5" />
                {job.location}
              </span>
            )}
          </div>
        </div>
        <span className="text-xs text-muted-foreground whitespace-nowrap">{postedDate}</span>
      </div>

      <p className={`mt-3 text-sm text-muted-foreground ${expanded ? "" : "line-clamp-2"}`}>
        {job.description}
      </p>

      {expanded && (
        <div className="mt-4 space-y-3">
          {job.requirements && (
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-1">Requirements</h4>
              <p className="text-sm text-muted-foreground whitespace-pre-line">{job.requirements}</p>
            </div>
          )}
          <div className="flex flex-wrap gap-3 pt-2 border-t border-border">
            <span className="text-sm font-medium text-foreground">Contact: {job.contactName}</span>
            {job.contactEmail && (
              <a href={`mailto:${job.contactEmail}`} className="flex items-center gap-1 text-sm text-primary hover:underline" data-testid={`link-email-${job.id}`}>
                <Mail className="w-3.5 h-3.5" /> {job.contactEmail}
              </a>
            )}
            {job.contactPhone && (
              <a href={`tel:${job.contactPhone}`} className="flex items-center gap-1 text-sm text-primary hover:underline" data-testid={`link-phone-${job.id}`}>
                <Phone className="w-3.5 h-3.5" /> {job.contactPhone}
              </a>
            )}
            {job.sourceUrl && (
              <a href={job.sourceUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm text-primary hover:underline font-medium" data-testid={`link-source-${job.id}`}>
                <ExternalLink className="w-3.5 h-3.5" /> View on City Website
              </a>
            )}
          </div>
        </div>
      )}

      <button
        onClick={() => setExpanded(!expanded)}
        className="mt-3 flex items-center gap-1 text-sm text-primary hover:underline font-medium"
        data-testid={`button-expand-${job.id}`}
      >
        {expanded ? (
          <>Show less <ChevronUp className="w-4 h-4" /></>
        ) : (
          <>View details <ChevronDown className="w-4 h-4" /></>
        )}
      </button>
    </div>
  );
}

function SeekerCard({ seeker }: { seeker: JobSeeker }) {
  const [expanded, setExpanded] = useState(false);
  const postedDate = seeker.createdAt ? new Date(seeker.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "";

  return (
    <div className="bg-card border border-border rounded-2xl p-5 hover:border-green-300 dark:hover:border-green-700 transition-colors" data-testid={`card-seeker-${seeker.id}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            {seeker.jobTypes?.map((t) => (
              <span key={t} className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                {t}
              </span>
            ))}
          </div>
          <h3 className="font-display font-bold text-lg text-foreground flex items-center gap-2" data-testid={`text-seeker-name-${seeker.id}`}>
            <User className="w-4 h-4 text-muted-foreground" />
            {seeker.name}
          </h3>
          <div className="flex items-center gap-3 mt-1 flex-wrap">
            {seeker.preferredLocation && (
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="w-3.5 h-3.5" />
                {seeker.preferredLocation}
              </span>
            )}
            {seeker.availability && (
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="w-3.5 h-3.5" />
                {seeker.availability}
              </span>
            )}
            {seeker.desiredPay && (
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                <DollarSign className="w-3.5 h-3.5" />
                {seeker.desiredPay}
              </span>
            )}
          </div>
        </div>
        <span className="text-xs text-muted-foreground whitespace-nowrap">{postedDate}</span>
      </div>

      <p className={`mt-3 text-sm text-muted-foreground ${expanded ? "" : "line-clamp-2"}`}>
        {seeker.about}
      </p>

      {expanded && (
        <div className="mt-4 space-y-3">
          {seeker.skills && (
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-1 flex items-center gap-1">
                <Wrench className="w-3.5 h-3.5" /> Skills
              </h4>
              <p className="text-sm text-muted-foreground">{seeker.skills}</p>
            </div>
          )}
          {seeker.experience && (
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-1">Experience</h4>
              <p className="text-sm text-muted-foreground whitespace-pre-line">{seeker.experience}</p>
            </div>
          )}
          <div className="flex flex-wrap gap-3 pt-2 border-t border-border">
            {seeker.email && (
              <a href={`mailto:${seeker.email}`} className="flex items-center gap-1 text-sm text-primary hover:underline" data-testid={`link-seeker-email-${seeker.id}`}>
                <Mail className="w-3.5 h-3.5" /> {seeker.email}
              </a>
            )}
            {seeker.phone && (
              <a href={`tel:${seeker.phone}`} className="flex items-center gap-1 text-sm text-primary hover:underline" data-testid={`link-seeker-phone-${seeker.id}`}>
                <Phone className="w-3.5 h-3.5" /> {seeker.phone}
              </a>
            )}
          </div>
        </div>
      )}

      <button
        onClick={() => setExpanded(!expanded)}
        className="mt-3 flex items-center gap-1 text-sm text-green-600 dark:text-green-400 hover:underline font-medium"
        data-testid={`button-expand-seeker-${seeker.id}`}
      >
        {expanded ? (
          <>Show less <ChevronUp className="w-4 h-4" /></>
        ) : (
          <>View details <ChevronDown className="w-4 h-4" /></>
        )}
      </button>
    </div>
  );
}

function PostJobForm({ onClose }: { onClose: () => void }) {
  const form = useForm({
    resolver: zodResolver(insertJobSchema),
    defaultValues: {
      title: "",
      company: "",
      type: "",
      description: "",
      location: "",
      pay: "",
      contactName: "",
      contactEmail: "",
      contactPhone: "",
      requirements: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/jobs", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/jobs"] });
      onClose();
    },
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-card border border-border rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl hover:bg-accent transition-colors"
          data-testid="button-close-form"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="font-display text-2xl font-bold text-foreground mb-1" data-testid="text-post-title">Post a Job or Gig</h2>
        <p className="text-muted-foreground text-sm mb-6">Share a job opportunity with the Cambridge community.</p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit((data) => mutation.mutate(data))} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem className="sm:col-span-2">
                    <FormLabel>Job Title *</FormLabel>
                    <FormControl>
                      <input
                        {...field}
                        className="flex w-full rounded-xl border border-input bg-background px-4 py-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        placeholder="e.g. Line Cook, Lawn Care Helper, Warehouse Associate"
                        data-testid="input-title"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="company"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company / Posted By *</FormLabel>
                    <FormControl>
                      <input
                        {...field}
                        className="flex w-full rounded-xl border border-input bg-background px-4 py-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        placeholder="Business name or your name"
                        data-testid="input-company"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Job Type *</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="rounded-xl" data-testid="select-job-type">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {JOB_TYPES.map((type) => (
                          <SelectItem key={type} value={type}>{type}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description *</FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      rows={4}
                      placeholder="Describe the role, responsibilities, and what makes it a great opportunity..."
                      className="rounded-xl resize-none"
                      data-testid="input-description"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                        placeholder="e.g. Cambridge, MD or Remote"
                        data-testid="input-location"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="pay"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Pay / Compensation</FormLabel>
                    <FormControl>
                      <input
                        {...field}
                        className="flex w-full rounded-xl border border-input bg-background px-4 py-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        placeholder="e.g. $15/hr, $200 flat, Negotiable"
                        data-testid="input-pay"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="requirements"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Requirements</FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      rows={2}
                      placeholder="Any skills, experience, or certifications needed..."
                      className="rounded-xl resize-none"
                      data-testid="input-requirements"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="border-t border-border pt-4">
              <h3 className="font-display text-sm font-bold text-foreground mb-3">Contact Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="contactName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name *</FormLabel>
                      <FormControl>
                        <input
                          {...field}
                          className="flex w-full rounded-xl border border-input bg-background px-4 py-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          placeholder="Your name"
                          data-testid="input-contact-name"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="contactEmail"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <input
                          {...field}
                          type="email"
                          className="flex w-full rounded-xl border border-input bg-background px-4 py-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          placeholder="you@email.com"
                          data-testid="input-contact-email"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="contactPhone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone</FormLabel>
                      <FormControl>
                        <input
                          {...field}
                          type="tel"
                          className="flex w-full rounded-xl border border-input bg-background px-4 py-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          placeholder="(410) 555-0123"
                          data-testid="input-contact-phone"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <div className="flex gap-3 justify-end pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 rounded-2xl border border-border text-foreground font-bold hover:bg-accent transition-colors"
                data-testid="button-cancel"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={mutation.isPending}
                className="px-6 py-3 rounded-2xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center gap-2"
                data-testid="button-submit-job"
              >
                {mutation.isPending ? (
                  <>
                    <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    Posting...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Post Job
                  </>
                )}
              </button>
            </div>

            {mutation.isError && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-4 text-red-800 dark:text-red-300 text-sm" data-testid="text-error">
                Something went wrong posting your job. Please try again.
              </div>
            )}
          </form>
        </Form>
      </div>
    </div>
  );
}

function PostSeekerForm({ onClose }: { onClose: () => void }) {
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);

  const form = useForm({
    resolver: zodResolver(insertJobSeekerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      jobTypes: [] as string[],
      skills: "",
      experience: "",
      availability: "",
      preferredLocation: "",
      desiredPay: "",
      about: "",
    },
  });

  const toggleType = (type: string) => {
    const updated = selectedTypes.includes(type)
      ? selectedTypes.filter((t) => t !== type)
      : [...selectedTypes, type];
    setSelectedTypes(updated);
    form.setValue("jobTypes", updated);
  };

  const mutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/job-seekers", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/job-seekers"] });
      onClose();
    },
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-card border border-border rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl hover:bg-accent transition-colors"
          data-testid="button-close-seeker-form"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="font-display text-2xl font-bold text-foreground mb-1" data-testid="text-seeker-form-title">Looking for Work</h2>
        <p className="text-muted-foreground text-sm mb-6">Let employers in Cambridge know what kind of work you're looking for.</p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit((data) => mutation.mutate(data))} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Name *</FormLabel>
                    <FormControl>
                      <input
                        {...field}
                        className="flex w-full rounded-xl border border-input bg-background px-4 py-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        placeholder="Your name"
                        data-testid="input-seeker-name"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <input
                        {...field}
                        type="email"
                        className="flex w-full rounded-xl border border-input bg-background px-4 py-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        placeholder="you@email.com"
                        data-testid="input-seeker-email"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone</FormLabel>
                    <FormControl>
                      <input
                        {...field}
                        type="tel"
                        className="flex w-full rounded-xl border border-input bg-background px-4 py-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        placeholder="(410) 555-0123"
                        data-testid="input-seeker-phone"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div>
              <FormLabel className="mb-2 block">What type of work are you looking for? *</FormLabel>
              <div className="flex flex-wrap gap-2">
                {JOB_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => toggleType(type)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                      selectedTypes.includes(type)
                        ? "bg-green-100 border-green-300 text-green-700 dark:bg-green-900/40 dark:border-green-700 dark:text-green-400"
                        : "bg-background border-input text-muted-foreground hover:border-green-300 hover:text-green-600"
                    }`}
                    data-testid={`toggle-type-${type.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {type}
                  </button>
                ))}
              </div>
              {form.formState.errors.jobTypes && (
                <p className="text-sm text-destructive mt-1">{form.formState.errors.jobTypes.message}</p>
              )}
            </div>

            <FormField
              control={form.control}
              name="about"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>About You *</FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      rows={3}
                      placeholder="Tell employers a bit about yourself — what you're good at, what you enjoy doing, and what you're looking for..."
                      className="rounded-xl resize-none"
                      data-testid="input-seeker-about"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="skills"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Skills</FormLabel>
                    <FormControl>
                      <input
                        {...field}
                        className="flex w-full rounded-xl border border-input bg-background px-4 py-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        placeholder="e.g. Cooking, driving, carpentry, customer service"
                        data-testid="input-seeker-skills"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="experience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Experience</FormLabel>
                    <FormControl>
                      <input
                        {...field}
                        className="flex w-full rounded-xl border border-input bg-background px-4 py-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        placeholder="e.g. 3 years in food service"
                        data-testid="input-seeker-experience"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="availability"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Availability</FormLabel>
                    <FormControl>
                      <input
                        {...field}
                        className="flex w-full rounded-xl border border-input bg-background px-4 py-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        placeholder="e.g. Weekdays, evenings, flexible"
                        data-testid="input-seeker-availability"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="preferredLocation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Preferred Area</FormLabel>
                    <FormControl>
                      <input
                        {...field}
                        className="flex w-full rounded-xl border border-input bg-background px-4 py-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        placeholder="e.g. Cambridge, Dorchester County"
                        data-testid="input-seeker-location"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="desiredPay"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Desired Pay</FormLabel>
                  <FormControl>
                    <input
                      {...field}
                      className="flex w-full rounded-xl border border-input bg-background px-4 py-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      placeholder="e.g. $14+/hr, negotiable, open"
                      data-testid="input-seeker-pay"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex gap-3 justify-end pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 rounded-2xl border border-border text-foreground font-bold hover:bg-accent transition-colors"
                data-testid="button-cancel-seeker"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={mutation.isPending}
                className="px-6 py-3 rounded-2xl bg-green-600 hover:bg-green-700 text-white font-bold transition-colors disabled:opacity-50 flex items-center gap-2"
                data-testid="button-submit-seeker"
              >
                {mutation.isPending ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Posting...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Post Profile
                  </>
                )}
              </button>
            </div>

            {mutation.isError && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-4 text-red-800 dark:text-red-300 text-sm" data-testid="text-seeker-error">
                Something went wrong. Please try again.
              </div>
            )}
          </form>
        </Form>
      </div>
    </div>
  );
}

export default function Jobs() {
  const [tab, setTab] = useState<"listings" | "seekers">("listings");
  const [showJobForm, setShowJobForm] = useState(false);
  const [showSeekerForm, setShowSeekerForm] = useState(false);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");

  const jobParams = new URLSearchParams();
  if (typeFilter) jobParams.set("type", typeFilter);
  if (search) jobParams.set("search", search);
  const jobQuery = jobParams.toString();

  const seekerParams = new URLSearchParams();
  if (search) seekerParams.set("search", search);
  const seekerQuery = seekerParams.toString();

  const { data: jobsList = [], isLoading: jobsLoading } = useQuery<Job[]>({
    queryKey: ["/api/jobs", jobQuery],
    queryFn: async () => {
      const res = await fetch(`/api/jobs${jobQuery ? `?${jobQuery}` : ""}`);
      if (!res.ok) throw new Error("Failed to fetch jobs");
      return res.json();
    },
    enabled: tab === "listings",
  });

  const { data: seekersList = [], isLoading: seekersLoading } = useQuery<JobSeeker[]>({
    queryKey: ["/api/job-seekers", seekerQuery],
    queryFn: async () => {
      const res = await fetch(`/api/job-seekers${seekerQuery ? `?${seekerQuery}` : ""}`);
      if (!res.ok) throw new Error("Failed to fetch seekers");
      return res.json();
    },
    enabled: tab === "seekers",
  });

  const isLoading = tab === "listings" ? jobsLoading : seekersLoading;

  return (
    <Shell>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12 md:py-16">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground flex items-center gap-3" data-testid="text-page-title">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-primary" />
              </div>
              Jobs & Volunteering
            </h1>
            <p className="text-muted-foreground mt-2">Local jobs, volunteering opportunities, and people looking for work in Cambridge.</p>
          </div>
          <div className="flex gap-2">
            {tab === "listings" ? (
              <button
                onClick={() => setShowJobForm(true)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors shrink-0"
                data-testid="button-post-job"
              >
                <Plus className="w-5 h-5" />
                Post a Job
              </button>
            ) : (
              <button
                onClick={() => setShowSeekerForm(true)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-green-600 hover:bg-green-700 text-white font-bold transition-colors shrink-0"
                data-testid="button-post-seeker"
              >
                <HandHelping className="w-5 h-5" />
                I'm Looking for Work
              </button>
            )}
          </div>
        </div>

        <div className="flex gap-1 p-1 bg-muted rounded-2xl mb-6">
          <button
            onClick={() => { setTab("listings"); setSearch(""); setTypeFilter(""); }}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors ${
              tab === "listings"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
            data-testid="tab-listings"
          >
            <Briefcase className="w-4 h-4" />
            Job Listings
          </button>
          <button
            onClick={() => { setTab("seekers"); setSearch(""); setTypeFilter(""); }}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors ${
              tab === "seekers"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
            data-testid="tab-seekers"
          >
            <HandHelping className="w-4 h-4" />
            Looking for Work
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={tab === "listings" ? "Search jobs..." : "Search people..."}
              className="w-full pl-10 pr-4 py-3 rounded-2xl border border-input bg-background text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              data-testid="input-search"
            />
          </div>
          {tab === "listings" && (
            <div className="relative">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="pl-10 pr-8 py-3 rounded-2xl border border-input bg-background text-sm appearance-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                data-testid="select-filter-type"
              >
                <option value="">All Types</option>
                {JOB_TYPES.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          )}
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-card border border-border rounded-2xl p-5 animate-pulse">
                <div className="h-4 w-20 bg-muted rounded mb-2" />
                <div className="h-5 w-2/3 bg-muted rounded mb-2" />
                <div className="h-3 w-1/3 bg-muted rounded" />
              </div>
            ))}
          </div>
        ) : tab === "listings" ? (
          jobsList.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <Briefcase className="w-8 h-8 text-muted-foreground" />
              </div>
              <h2 className="font-display text-xl font-bold text-foreground mb-2" data-testid="text-no-jobs">No jobs posted yet</h2>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Be the first to post a job or gig opportunity for the Cambridge community.
              </p>
              <button
                onClick={() => setShowJobForm(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors"
                data-testid="button-post-first"
              >
                <Plus className="w-5 h-5" />
                Post the First Job
              </button>
            </div>
          ) : (
            <div className="space-y-4" data-testid="list-jobs">
              {jobsList.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )
        ) : (
          seekersList.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <HandHelping className="w-8 h-8 text-muted-foreground" />
              </div>
              <h2 className="font-display text-xl font-bold text-foreground mb-2" data-testid="text-no-seekers">No one looking yet</h2>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Be the first to let employers know you're available for work.
              </p>
              <button
                onClick={() => setShowSeekerForm(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-green-600 hover:bg-green-700 text-white font-bold transition-colors"
                data-testid="button-post-first-seeker"
              >
                <HandHelping className="w-5 h-5" />
                Post Your Profile
              </button>
            </div>
          ) : (
            <div className="space-y-4" data-testid="list-seekers">
              {seekersList.map((seeker) => (
                <SeekerCard key={seeker.id} seeker={seeker} />
              ))}
            </div>
          )
        )}

        {showJobForm && <PostJobForm onClose={() => setShowJobForm(false)} />}
        {showSeekerForm && <PostSeekerForm onClose={() => setShowSeekerForm(false)} />}
      </div>
    </Shell>
  );
}
