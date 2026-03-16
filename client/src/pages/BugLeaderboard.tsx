import { Link } from "wouter";
import { Shell } from "@/components/layout/Shell";
import { useQuery } from "@tanstack/react-query";
import { Zap, Trophy, Award, Sparkles, ArrowRight } from "lucide-react";

export default function BugLeaderboard() {
  const { data: leaderboard, isLoading } = useQuery<
    Array<{ name: string; email?: string; points: number; count: number }>
  >({
    queryKey: ["/api/bugs/leaderboard"],
  });

  const medals = ["🥇", "🥈", "🥉"];

  return (
    <Shell>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10 md:py-14">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <Trophy className="w-8 h-8 text-primary" />
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Bug Hunters Leaderboard
            </h1>
          </div>
          <p className="text-lg text-muted-foreground">
            The community's top bug reporters. More reports = more points = glory on the board.
          </p>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 bg-card rounded-2xl border border-border animate-pulse" />
            ))}
          </div>
        ) : !leaderboard || leaderboard.length === 0 ? (
          <div className="text-center py-16 bg-card rounded-3xl border border-dashed border-border">
            <Sparkles className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="font-display text-xl font-bold text-foreground mb-2">
              No bug hunters yet
            </h3>
            <p className="text-muted-foreground mb-6">
              Be the first to find and report a bug. Help us improve Cambridge Help Desk!
            </p>
            <Link
              href="/report-bug"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors"
            >
              Report a Bug 🐛 <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {leaderboard.map((hunter, idx) => {
              const medal = idx < 3 ? medals[idx] : "🏅";
              return (
                <div
                  key={`${hunter.email || hunter.name}-${idx}`}
                  data-testid={`leaderboard-entry-${idx}`}
                  className={`flex items-center gap-4 p-5 rounded-2xl border-2 transition-all ${
                    idx < 3
                      ? "border-primary/30 bg-primary/5"
                      : "border-border bg-card hover:border-primary/30"
                  }`}
                >
                  <div className="text-4xl shrink-0">{medal}</div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-bold text-lg text-foreground">
                      {hunter.name}
                    </h3>
                    {hunter.email && (
                      <p className="text-sm text-muted-foreground truncate">{hunter.email}</p>
                    )}
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {hunter.count} report{hunter.count !== 1 ? "s" : ""}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="flex items-center justify-end gap-1.5 mb-1">
                      <Zap className="w-4 h-4 text-primary" />
                      <span className="font-display text-2xl font-bold text-primary">
                        {hunter.points}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground font-semibold">points</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-10 grid sm:grid-cols-3 gap-4">
          <div className="bg-card border border-border rounded-2xl p-4 text-center">
            <div className="text-3xl mb-2">🐜</div>
            <p className="text-sm text-muted-foreground font-medium">Low severity</p>
            <p className="font-bold text-primary mt-1">+10 pts</p>
          </div>
          <div className="bg-card border border-border rounded-2xl p-4 text-center">
            <div className="text-3xl mb-2">🚨</div>
            <p className="text-sm text-muted-foreground font-medium">Medium severity</p>
            <p className="font-bold text-primary mt-1">+15 pts</p>
          </div>
          <div className="bg-card border border-border rounded-2xl p-4 text-center">
            <div className="text-3xl mb-2">🔥</div>
            <p className="text-sm text-muted-foreground font-medium">Critical severity</p>
            <p className="font-bold text-primary mt-1">+25 pts</p>
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/report-bug"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors"
          >
            Find & Report a Bug 🐛 <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </Shell>
  );
}
