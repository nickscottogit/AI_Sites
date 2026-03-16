import { useState } from "react";
import { Link } from "wouter";
import { Shell } from "@/components/layout/Shell";
import { ArrowRight, CheckCircle2, Sparkles, BarChart3, Users } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useQuery } from "@tanstack/react-query";

type Answers = {
  needs_more: string[];
  restaurant_type: string;
  downtown_motivation: string;
  dream: string;
};

const Q1_OPTIONS = [
  { value: "restaurants", label: "🍽️ Restaurants & cafes" },
  { value: "shops", label: "🛍️ Shops & boutiques" },
  { value: "live_music", label: "🎶 Live music & venues" },
  { value: "parks", label: "🌿 Parks & green spaces" },
  { value: "events", label: "🎉 Community events" },
  { value: "jobs", label: "💼 Local jobs & businesses" },
  { value: "healthcare", label: "🏥 Healthcare & wellness" },
  { value: "family", label: "👶 Family & childcare" },
  { value: "nightlife", label: "🌙 Nightlife options" },
  { value: "transit", label: "🚌 Better transportation" },
];

const Q2_OPTIONS = [
  { value: "burger", label: "🍔 A great burger joint" },
  { value: "seafood", label: "🦞 Fresh local seafood" },
  { value: "sushi", label: "🍣 Sushi / Asian cuisine" },
  { value: "fancy", label: "🥂 A nice dinner spot" },
  { value: "vegan", label: "🥗 Vegan / plant-based" },
  { value: "foodtruck", label: "🚚 More food trucks" },
  { value: "mexican", label: "🌮 Mexican / Latin food" },
];

const Q3_OPTIONS = [
  { value: "more_shops", label: "🛍️ More shops & things to do" },
  { value: "events", label: "🎪 More events & festivals" },
  { value: "parking", label: "🅿️ Easier parking" },
  { value: "bars", label: "🍻 More bars & social spots" },
  { value: "more_going_on", label: "🌟 Just more going on in general" },
  { value: "already_here", label: "😌 I'm already there all the time!" },
];

const LABELS: Record<string, string> = {
  ...Object.fromEntries(Q1_OPTIONS.map((o) => [o.value, o.label])),
  ...Object.fromEntries(Q2_OPTIONS.map((o) => [o.value, o.label])),
  ...Object.fromEntries(Q3_OPTIONS.map((o) => [o.value, o.label])),
};

function ProgressBar({ step, total }: { step: number; total: number }) {
  return (
    <div className="w-full h-1.5 bg-border rounded-full overflow-hidden mb-8">
      <div
        className="h-full bg-primary rounded-full transition-all duration-500"
        style={{ width: `${(step / total) * 100}%` }}
      />
    </div>
  );
}

function ResultBar({ label, count, total, highlight }: { label: string; count: number; total: number; highlight?: boolean }) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <div className="mb-3">
      <div className="flex items-center justify-between text-sm mb-1">
        <span className={`font-medium ${highlight ? "text-primary" : "text-foreground"}`}>{label}</span>
        <span className="text-muted-foreground font-semibold">{pct}%</span>
      </div>
      <div className="h-2.5 bg-muted rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${highlight ? "bg-primary" : "bg-primary/40"}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export default function Survey() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({
    needs_more: [],
    restaurant_type: "",
    downtown_motivation: "",
    dream: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [responseNumber, setResponseNumber] = useState<number | null>(null);

  const { data: results } = useQuery<{
    totalResponses: number;
    results: Record<string, Record<string, number>>;
  }>({
    queryKey: ["/api/survey/results"],
    enabled: submitted,
  });

  const toggleMulti = (val: string) => {
    setAnswers((prev) => ({
      ...prev,
      needs_more: prev.needs_more.includes(val)
        ? prev.needs_more.filter((v) => v !== val)
        : [...prev.needs_more, val],
    }));
  };

  const selectSingle = (field: keyof Answers, val: string) => {
    setAnswers((prev) => ({ ...prev, [field]: val }));
    setTimeout(() => setStep((s) => s + 1), 250);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const res = await apiRequest("POST", "/api/survey", answers);
      const data = await res.json();
      setResponseNumber(data.responseNumber ?? null);
      setSubmitted(true);
      setStep(5);
    } catch {
      // still show thank you
      setSubmitted(true);
      setStep(5);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Shell>
      <div className="mx-auto max-w-2xl px-4 sm:px-6 py-12 md:py-16 min-h-[80vh] flex flex-col justify-center">

        {/* ── INTRO ── */}
        {step === 0 && (
          <div className="text-center">
            <div className="text-6xl mb-6">🏙️</div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Help shape Cambridge's future!
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
              4 quick questions. No account needed. Your answers help us understand what residents actually want to see more of.
            </p>
            <button
              onClick={() => setStep(1)}
              data-testid="button-start-survey"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-primary text-primary-foreground font-bold text-lg hover:bg-primary/90 transition-colors"
            >
              Let's go! <ArrowRight className="w-5 h-5" />
            </button>
            <p className="text-sm text-muted-foreground mt-4">Takes about 60 seconds</p>
          </div>
        )}

        {/* ── Q1: Needs more (multi-select) ── */}
        {step === 1 && (
          <div>
            <ProgressBar step={1} total={4} />
            <p className="text-sm font-semibold text-primary mb-2 uppercase tracking-wide">Question 1 of 4</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
              Cambridge needs more of...
            </h2>
            <p className="text-muted-foreground mb-6">Pick everything that applies!</p>
            <div className="grid grid-cols-2 gap-3 mb-8">
              {Q1_OPTIONS.map((opt) => {
                const selected = answers.needs_more.includes(opt.value);
                return (
                  <button
                    key={opt.value}
                    onClick={() => toggleMulti(opt.value)}
                    data-testid={`opt-${opt.value}`}
                    className={`text-left px-4 py-3 rounded-2xl border-2 font-medium text-sm transition-all ${
                      selected
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-card hover:border-primary/40 text-foreground"
                    }`}
                  >
                    {selected && <CheckCircle2 className="w-3.5 h-3.5 inline mr-1.5 text-primary" />}
                    {opt.label}
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => setStep(2)}
              disabled={answers.needs_more.length === 0}
              data-testid="button-next-q1"
              className="w-full py-3.5 rounded-2xl bg-primary text-primary-foreground font-bold text-base disabled:opacity-40 hover:bg-primary/90 transition-colors"
            >
              {answers.needs_more.length === 0 ? "Pick at least one →" : `Next → (${answers.needs_more.length} selected)`}
            </button>
          </div>
        )}

        {/* ── Q2: Restaurant (single) ── */}
        {step === 2 && (
          <div>
            <ProgressBar step={2} total={4} />
            <p className="text-sm font-semibold text-primary mb-2 uppercase tracking-wide">Question 2 of 4</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
              Dream restaurant for Cambridge?
            </h2>
            <p className="text-muted-foreground mb-6">If one opened tomorrow — which would you want?</p>
            <div className="space-y-3">
              {Q2_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => selectSingle("restaurant_type", opt.value)}
                  data-testid={`opt-${opt.value}`}
                  className={`w-full text-left px-5 py-4 rounded-2xl border-2 font-medium text-base transition-all ${
                    answers.restaurant_type === opt.value
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-card hover:border-primary/40 text-foreground hover:bg-muted/30"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── Q3: Downtown (single) ── */}
        {step === 3 && (
          <div>
            <ProgressBar step={3} total={4} />
            <p className="text-sm font-semibold text-primary mb-2 uppercase tracking-wide">Question 3 of 4</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
              What would get you downtown more?
            </h2>
            <p className="text-muted-foreground mb-6">Be honest — we can take it!</p>
            <div className="space-y-3">
              {Q3_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => selectSingle("downtown_motivation", opt.value)}
                  data-testid={`opt-${opt.value}`}
                  className={`w-full text-left px-5 py-4 rounded-2xl border-2 font-medium text-base transition-all ${
                    answers.downtown_motivation === opt.value
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-card hover:border-primary/40 text-foreground hover:bg-muted/30"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── Q4: Wild idea (text) ── */}
        {step === 4 && (
          <div>
            <ProgressBar step={4} total={4} />
            <p className="text-sm font-semibold text-primary mb-2 uppercase tracking-wide">Question 4 of 4</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
              Any wild ideas? 💡
            </h2>
            <p className="text-muted-foreground mb-6">
              A rooftop bar? A weekly farmers market? A dog park? Dream big — this is totally optional.
            </p>
            <textarea
              value={answers.dream}
              onChange={(e) => setAnswers((p) => ({ ...p, dream: e.target.value }))}
              placeholder="e.g. A waterfront music festival, a late-night diner, a community garden..."
              data-testid="input-dream"
              rows={4}
              className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-card text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none text-base resize-none mb-6"
            />
            <div className="flex gap-3">
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                data-testid="button-submit-survey"
                className="flex-1 py-3.5 rounded-2xl bg-primary text-primary-foreground font-bold text-base hover:bg-primary/90 transition-colors disabled:opacity-60"
              >
                {isSubmitting ? "Submitting..." : answers.dream.trim() ? "Share it! 🎉" : "Submit →"}
              </button>
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                data-testid="button-skip-submit"
                className="px-6 py-3.5 rounded-2xl border-2 border-border bg-card text-muted-foreground font-semibold text-base hover:bg-muted transition-colors disabled:opacity-60"
              >
                Skip
              </button>
            </div>
          </div>
        )}

        {/* ── RESULTS / THANK YOU ── */}
        {step === 5 && (
          <div>
            <div className="text-center mb-10">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="font-display text-3xl font-bold text-foreground mb-2">
                Thanks for your input!
              </h2>
              {responseNumber && (
                <p className="text-muted-foreground text-lg">
                  You're response <span className="font-bold text-primary">#{responseNumber}</span> 💙
                </p>
              )}
              {!responseNumber && (
                <p className="text-muted-foreground text-lg">Your voice matters — here's what the community is saying.</p>
              )}
            </div>

            {results && results.totalResponses > 0 ? (
              <div className="space-y-8">
                <div className="bg-card border border-border rounded-3xl p-6">
                  <div className="flex items-center gap-2 mb-5">
                    <Users className="w-5 h-5 text-primary" />
                    <h3 className="font-display font-bold text-lg text-foreground">
                      What Cambridge wants more of
                    </h3>
                    <span className="ml-auto text-sm text-muted-foreground">{results.totalResponses} responses</span>
                  </div>
                  {Object.entries(results.results.needs_more || {})
                    .sort(([, a], [, b]) => b - a)
                    .slice(0, 6)
                    .map(([val, count]) => (
                      <ResultBar
                        key={val}
                        label={LABELS[val] || val}
                        count={count}
                        total={results.totalResponses}
                        highlight={answers.needs_more.includes(val)}
                      />
                    ))}
                </div>

                <div className="bg-card border border-border rounded-3xl p-6">
                  <div className="flex items-center gap-2 mb-5">
                    <BarChart3 className="w-5 h-5 text-primary" />
                    <h3 className="font-display font-bold text-lg text-foreground">
                      Dream restaurants
                    </h3>
                  </div>
                  {Object.entries(results.results.restaurant_type || {})
                    .sort(([, a], [, b]) => b - a)
                    .slice(0, 5)
                    .map(([val, count]) => (
                      <ResultBar
                        key={val}
                        label={LABELS[val] || val}
                        count={count}
                        total={results.totalResponses}
                        highlight={answers.restaurant_type === val}
                      />
                    ))}
                </div>

                <div className="bg-card border border-border rounded-3xl p-6">
                  <div className="flex items-center gap-2 mb-5">
                    <Sparkles className="w-5 h-5 text-primary" />
                    <h3 className="font-display font-bold text-lg text-foreground">
                      Getting downtown
                    </h3>
                  </div>
                  {Object.entries(results.results.downtown_motivation || {})
                    .sort(([, a], [, b]) => b - a)
                    .map(([val, count]) => (
                      <ResultBar
                        key={val}
                        label={LABELS[val] || val}
                        count={count}
                        total={results.totalResponses}
                        highlight={answers.downtown_motivation === val}
                      />
                    ))}
                </div>
              </div>
            ) : (
              <div className="bg-card border border-border rounded-3xl p-10 text-center">
                <Sparkles className="w-10 h-10 text-primary/40 mx-auto mb-3" />
                <p className="text-muted-foreground">
                  Results will appear here once more people respond. Share this survey!
                </p>
              </div>
            )}

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="/services"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-primary text-primary-foreground font-bold text-base"
              >
                Explore Services <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-2xl border-2 border-border bg-card text-foreground font-semibold text-base hover:bg-muted transition-colors"
              >
                Back to Home
              </Link>
            </div>
          </div>
        )}
      </div>
    </Shell>
  );
}
