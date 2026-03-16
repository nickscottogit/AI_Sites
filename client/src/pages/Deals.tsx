import { useState } from "react";
import { Shell } from "@/components/layout/Shell";
import { DEAL_CATEGORIES, type DealCategory } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import {
  Bell,
  BellOff,
  Check,
  Mail,
  Phone,
  Tag,
  Settings,
  ArrowRight,
  Copy,
  Pause,
  Play,
  Search,
} from "lucide-react";

type ViewMode = "subscribe" | "confirmed" | "manage" | "lookup";

interface Subscriber {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  preferredContact: string;
  categories: string[];
  active: boolean;
  lookupToken: string;
}

export default function Deals() {
  const { toast } = useToast();
  const [mode, setMode] = useState<ViewMode>("subscribe");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredContact, setPreferredContact] = useState<"email" | "text">("email");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [token, setToken] = useState("");
  const [subscriber, setSubscriber] = useState<Subscriber | null>(null);

  const [lookupEmail, setLookupEmail] = useState("");
  const [lookupPhone, setLookupPhone] = useState("");
  const [lookupMethod, setLookupMethod] = useState<"email" | "phone">("email");
  const [isLookingUp, setIsLookingUp] = useState(false);

  const [isSaving, setIsSaving] = useState(false);

  const allCategories = Object.entries(DEAL_CATEGORIES) as [DealCategory, typeof DEAL_CATEGORIES[DealCategory]][];

  function toggleCategory(cat: string) {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  }

  function toggleManageCategory(cat: string) {
    if (!subscriber) return;
    const updated = subscriber.categories.includes(cat)
      ? subscriber.categories.filter((c) => c !== cat)
      : [...subscriber.categories, cat];
    setSubscriber({ ...subscriber, categories: updated });
  }

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (selectedCategories.length === 0) {
      toast({ title: "Select at least one category", variant: "destructive" });
      return;
    }
    if (preferredContact === "email" && !email) {
      toast({ title: "Please enter your email address", variant: "destructive" });
      return;
    }
    if (preferredContact === "text" && !phone) {
      toast({ title: "Please enter your phone number", variant: "destructive" });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await apiRequest("POST", "/api/deals/subscribe", {
        name,
        email: email || "",
        phone: phone || "",
        preferredContact,
        categories: selectedCategories,
      });
      const data = await res.json();
      setToken(data.token);
      setSubscriber(data.subscriber);
      setMode("confirmed");
      toast({ title: "You're subscribed!", description: "You'll start getting deal alerts soon." });
    } catch (err: any) {
      toast({ title: "Something went wrong", description: err.message, variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleLookup(e: React.FormEvent) {
    e.preventDefault();
    const payload = lookupMethod === "email" ? { email: lookupEmail } : { phone: lookupPhone };
    if (lookupMethod === "email" && !lookupEmail) return;
    if (lookupMethod === "phone" && !lookupPhone) return;

    setIsLookingUp(true);
    try {
      const res = await apiRequest("POST", "/api/deals/lookup", payload);
      const data = await res.json();
      setSubscriber(data);
      setToken(data.lookupToken);
      setMode("manage");
    } catch (err: any) {
      toast({ title: "Not found", description: "No subscription found. Try subscribing instead!", variant: "destructive" });
    } finally {
      setIsLookingUp(false);
    }
  }

  async function handleSaveChanges() {
    if (!subscriber || !token) return;
    setIsSaving(true);
    try {
      const res = await apiRequest("PATCH", `/api/deals/manage/${token}`, {
        categories: subscriber.categories,
        active: subscriber.active,
      });
      const updated = await res.json();
      setSubscriber(updated);
      toast({ title: "Subscription updated!", description: subscriber.active ? "Your preferences have been saved." : "Alerts paused. You can resume anytime." });
    } catch (err: any) {
      toast({ title: "Failed to save", description: err.message, variant: "destructive" });
    } finally {
      setIsSaving(false);
    }
  }

  function copyToken() {
    navigator.clipboard.writeText(token);
    toast({ title: "Copied!", description: "Management token copied to clipboard." });
  }

  return (
    <Shell>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-sm font-bold mb-4">
            <Tag className="w-4 h-4" />
            Local Deals & Promotions
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3" data-testid="text-deals-title">
            Cambridge Deals & Alerts
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Never miss a sale, discount, or special offer from local Cambridge businesses.
            Pick your categories and get alerts delivered right to you.
          </p>
        </div>

        {mode === "subscribe" && (
          <>
            <div className="flex justify-end mb-6">
              <button
                onClick={() => setMode("lookup")}
                className="inline-flex items-center gap-2 text-sm text-primary font-medium hover:underline"
                data-testid="button-manage-existing"
              >
                <Settings className="w-4 h-4" />
                Manage Existing Subscription
              </button>
            </div>

            <form onSubmit={handleSubscribe} className="space-y-8">
              <div className="bg-card rounded-2xl border border-border p-6 space-y-5">
                <h2 className="font-display text-xl font-bold text-foreground">Your Information</h2>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                    placeholder="Your name"
                    data-testid="input-deal-name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">How do you want to receive alerts?</label>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setPreferredContact("email")}
                      data-testid="button-contact-email"
                      className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 font-medium transition-all ${
                        preferredContact === "email"
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-border text-muted-foreground hover:border-primary/30"
                      }`}
                    >
                      <Mail className="w-4 h-4" />
                      Email
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreferredContact("text")}
                      data-testid="button-contact-text"
                      className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 font-medium transition-all ${
                        preferredContact === "text"
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-border text-muted-foreground hover:border-primary/30"
                      }`}
                    >
                      <Phone className="w-4 h-4" />
                      Text Message
                    </button>
                  </div>
                </div>

                {preferredContact === "email" && (
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                      placeholder="you@example.com"
                      data-testid="input-deal-email"
                    />
                  </div>
                )}

                {preferredContact === "text" && (
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Phone Number</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                      placeholder="(410) 555-1234"
                      data-testid="input-deal-phone"
                    />
                  </div>
                )}
              </div>

              <div className="bg-card rounded-2xl border border-border p-6">
                <h2 className="font-display text-xl font-bold text-foreground mb-2">Pick Your Deal Categories</h2>
                <p className="text-sm text-muted-foreground mb-5">
                  Select the types of deals you want to hear about. You can change these anytime.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {allCategories.map(([key, cat]) => {
                    const isSelected = selectedCategories.includes(key);
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => toggleCategory(key)}
                        data-testid={`category-toggle-${key}`}
                        className={`relative flex items-start gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                          isSelected
                            ? "border-primary bg-primary/5 shadow-sm"
                            : "border-border hover:border-primary/30 hover:bg-muted/50"
                        }`}
                      >
                        <span className="text-2xl shrink-0">{cat.emoji}</span>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-foreground text-sm">{cat.label}</p>
                          <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{cat.desc}</p>
                        </div>
                        {isSelected && (
                          <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                            <Check className="w-3 h-3 text-primary-foreground" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedCategories(allCategories.map(([k]) => k))}
                    className="text-sm text-primary font-medium hover:underline"
                    data-testid="button-select-all"
                  >
                    Select All
                  </button>
                  <span className="text-muted-foreground">·</span>
                  <button
                    type="button"
                    onClick={() => setSelectedCategories([])}
                    className="text-sm text-muted-foreground font-medium hover:underline"
                    data-testid="button-clear-all"
                  >
                    Clear All
                  </button>
                  <span className="ml-auto text-sm text-muted-foreground">
                    {selectedCategories.length} of {allCategories.length} selected
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                data-testid="button-subscribe"
                className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-primary text-primary-foreground font-bold text-lg hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                {isSubmitting ? (
                  "Subscribing..."
                ) : (
                  <>
                    <Bell className="w-5 h-5" />
                    Subscribe to Deal Alerts
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          </>
        )}

        {mode === "confirmed" && subscriber && (
          <div className="bg-card rounded-2xl border border-border p-8 text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto">
              <Check className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-2">You're Subscribed!</h2>
              <p className="text-muted-foreground">
                You'll receive deal alerts for <strong>{subscriber.categories.length}</strong> categories
                via <strong>{subscriber.preferredContact === "email" ? "email" : "text message"}</strong>.
              </p>
            </div>

            <div className="inline-flex flex-wrap gap-2 justify-center">
              {subscriber.categories.map((cat) => {
                const info = DEAL_CATEGORIES[cat as DealCategory];
                return info ? (
                  <span key={cat} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium">
                    {info.emoji} {info.label}
                  </span>
                ) : null;
              })}
            </div>

            <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4 text-left">
              <p className="text-sm font-semibold text-amber-800 dark:text-amber-300 mb-2">
                Save your management token
              </p>
              <p className="text-xs text-amber-700 dark:text-amber-400 mb-3">
                Use this token to manage your subscription later — change categories, pause, or unsubscribe.
              </p>
              <div className="flex items-center gap-2">
                <code className="flex-1 px-3 py-2 rounded-lg bg-amber-100 dark:bg-amber-900/40 text-amber-900 dark:text-amber-200 text-xs font-mono break-all" data-testid="text-token">
                  {token}
                </code>
                <button
                  onClick={copyToken}
                  className="shrink-0 p-2 rounded-lg hover:bg-amber-200 dark:hover:bg-amber-800 transition-colors"
                  data-testid="button-copy-token"
                >
                  <Copy className="w-4 h-4 text-amber-700 dark:text-amber-300" />
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => {
                  setMode("manage");
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border-2 border-primary text-primary font-bold hover:bg-primary/5 transition-colors"
                data-testid="button-manage-subscription"
              >
                <Settings className="w-4 h-4" />
                Manage Subscription
              </button>
              <button
                onClick={() => {
                  setMode("subscribe");
                  setName("");
                  setEmail("");
                  setPhone("");
                  setSelectedCategories([]);
                  setSubscriber(null);
                  setToken("");
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-muted-foreground font-medium hover:bg-muted transition-colors"
              >
                New Subscription
              </button>
            </div>
          </div>
        )}

        {mode === "lookup" && (
          <div className="bg-card rounded-2xl border border-border p-8 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-foreground">Find Your Subscription</h2>
              <button
                onClick={() => setMode("subscribe")}
                className="text-sm text-primary font-medium hover:underline"
                data-testid="button-back-subscribe"
              >
                ← Subscribe instead
              </button>
            </div>

            <p className="text-sm text-muted-foreground">
              Enter the email or phone number you used when subscribing and we'll pull up your preferences.
            </p>

            <div className="flex gap-3 mb-4">
              <button
                type="button"
                onClick={() => setLookupMethod("email")}
                data-testid="button-lookup-by-email"
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border-2 font-medium text-sm transition-all ${
                  lookupMethod === "email"
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-border text-muted-foreground hover:border-primary/30"
                }`}
              >
                <Mail className="w-4 h-4" />
                By Email
              </button>
              <button
                type="button"
                onClick={() => setLookupMethod("phone")}
                data-testid="button-lookup-by-phone"
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border-2 font-medium text-sm transition-all ${
                  lookupMethod === "phone"
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-border text-muted-foreground hover:border-primary/30"
                }`}
              >
                <Phone className="w-4 h-4" />
                By Phone
              </button>
            </div>

            <form onSubmit={handleLookup} className="flex gap-3">
              {lookupMethod === "email" ? (
                <input
                  type="email"
                  value={lookupEmail}
                  onChange={(e) => setLookupEmail(e.target.value)}
                  required
                  className="flex-1 px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                  placeholder="you@example.com"
                  data-testid="input-lookup-email"
                />
              ) : (
                <input
                  type="tel"
                  value={lookupPhone}
                  onChange={(e) => setLookupPhone(e.target.value)}
                  required
                  className="flex-1 px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                  placeholder="(410) 555-1234"
                  data-testid="input-lookup-phone"
                />
              )}
              <button
                type="submit"
                disabled={isLookingUp}
                data-testid="button-lookup"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                <Search className="w-4 h-4" />
                {isLookingUp ? "Looking..." : "Find"}
              </button>
            </form>
          </div>
        )}

        {mode === "manage" && subscriber && (
          <div className="space-y-6">
            <div className="bg-card rounded-2xl border border-border p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-foreground">Manage Your Alerts</h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    Welcome back, <strong>{subscriber.name}</strong>! Toggle categories on or off, or pause all alerts.
                  </p>
                </div>
                <div className={`px-3 py-1.5 rounded-full text-xs font-bold ${
                  subscriber.active
                    ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300"
                    : "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300"
                }`} data-testid="text-subscription-status">
                  {subscriber.active ? "Active" : "Paused"}
                </div>
              </div>

              <button
                onClick={() => setSubscriber({ ...subscriber, active: !subscriber.active })}
                data-testid="button-toggle-active"
                className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 font-semibold transition-all mb-6 ${
                  subscriber.active
                    ? "border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                    : "border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
                }`}
              >
                {subscriber.active ? (
                  <>
                    <Pause className="w-4 h-4" />
                    Pause All Alerts
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Resume All Alerts
                  </>
                )}
              </button>

              <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">Your Categories</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {allCategories.map(([key, cat]) => {
                  const isActive = subscriber.categories.includes(key);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleManageCategory(key)}
                      data-testid={`manage-category-${key}`}
                      className={`relative flex items-start gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                        isActive
                          ? "border-primary bg-primary/5 shadow-sm"
                          : "border-border opacity-60 hover:opacity-100 hover:border-primary/30"
                      }`}
                    >
                      <span className="text-2xl shrink-0">{cat.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-foreground text-sm">{cat.label}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{cat.desc}</p>
                      </div>
                      {isActive && (
                        <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                          <Check className="w-3 h-3 text-primary-foreground" />
                        </div>
                      )}
                      {!isActive && (
                        <div className="absolute top-3 right-3 w-5 h-5 rounded-full border-2 border-border" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 text-sm text-muted-foreground">
                {subscriber.categories.length} of {allCategories.length} categories active
              </div>
            </div>

            <button
              onClick={handleSaveChanges}
              disabled={isSaving}
              data-testid="button-save-changes"
              className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-primary text-primary-foreground font-bold text-lg hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </button>

            <button
              onClick={() => {
                setMode("subscribe");
                setSubscriber(null);
                setToken("");
                setName("");
                setEmail("");
                setPhone("");
                setSelectedCategories([]);
              }}
              className="w-full text-center text-sm text-muted-foreground hover:underline"
            >
              ← Back to new subscription
            </button>
          </div>
        )}

        <div className="mt-12 bg-muted/50 rounded-2xl p-6 text-center">
          <BellOff className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
          <h3 className="font-semibold text-foreground mb-1">Full control, always</h3>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            You can change your categories, pause alerts, or unsubscribe at any time.
            Just come back to this page and look up your subscription by email.
          </p>
        </div>
      </div>
    </Shell>
  );
}
