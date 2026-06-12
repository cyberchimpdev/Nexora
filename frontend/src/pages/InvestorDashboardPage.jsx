import {
  ArrowRight,
  Bookmark,
  Compass,
  Handshake,
  LineChart,
  MessageCircle,
  WalletCards,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";

import AppLayout from "../components/common/AppLayout";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import ScoreCard from "../components/common/ScoreCard";
import {
  getInvestorMatches,
  getInvestorPreferences,
} from "../services/investorService";

function InvestorDashboardPage() {
  const [matches, setMatches] = useState([]);
  const [preferences, setPreferences] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const topMatches = useMemo(() => matches.slice(0, 3), [matches]);

  const averageFeasibility = useMemo(() => {
    if (!matches.length) return 0;

    const total = matches.reduce(
      (sum, startup) => sum + Number(startup.feasibility_score || 0),
      0,
    );

    return Math.round(total / matches.length);
  }, [matches]);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const [matchData, preferenceData] = await Promise.all([
          getInvestorMatches(),
          getInvestorPreferences(),
        ]);

        setMatches(matchData);
        setPreferences(preferenceData);
      } catch {
        setError("Failed to load investor dashboard.");
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  const preferenceSummary = preferences
    ? `Budget NPR ${Number(preferences.min_budget).toLocaleString()}–${Number(
        preferences.max_budget,
      ).toLocaleString()}, ${preferences.preferred_categories?.join(
        ", ",
      )} focus, ${preferences.max_risk_level} risk tolerance, minimum feasibility ${
        preferences.min_feasibility_score
      }.`
    : "Set your preferences to improve startup matching.";

  return (
    <AppLayout
      title="Investor Workspace"
      description="Review matched startups, investment preferences, and deal conversations."
    >
      {error ? (
        <div className="mb-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">
          {error}
        </div>
      ) : null}

      <section className="relative overflow-hidden rounded-[34px] bg-[#07120D] p-6 text-white shadow-xl shadow-slate-900/10 sm:p-8 soft-shadow">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#A7F36F]/15 blur-[90px]" />

        <div className="relative z-10 grid gap-8 xl:grid-cols-[1fr_0.44fr] xl:items-center">
          <div>
            <Badge variant="success">Investor Mode</Badge>

            <h2 className="mt-5 max-w-4xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Discover startup opportunities with context, not noise.
            </h2>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/58">
              Nexora ranks opportunities using your budget range, category
              focus, feasibility score, location fit, and risk tolerance.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link to="/investor/marketplace">
                <Button className="bg-[#A7F36F] text-black hover:bg-[#8EEA5A]">
                  <Compass size={17} />
                  Open Marketplace
                </Button>
              </Link>

              <Link to="/investor/preferences">
                <Button variant="secondary">
                  Edit Preferences
                  <ArrowRight size={17} />
                </Button>
              </Link>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/6 p-5 backdrop-blur soft-shadow">
            <WalletCards size={24} className="text-[#A7F36F]" />
            <h3 className="mt-5 font-display text-2xl font-semibold">
              Current Preference
            </h3>
            <p className="mt-3 text-sm leading-7 text-white/55">
              {preferenceSummary}
            </p>
          </div>
        </div>
      </section>

      {loading ? (
        <>
          <section className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-36 animate-pulse rounded-[30px] border border-slate-200 bg-white"
              />
            ))}
          </section>

          <section className="mt-6 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
            <div className="h-96 animate-pulse rounded-[30px] border border-slate-200 bg-white" />
            <div className="h-96 animate-pulse rounded-[30px] border border-slate-200 bg-white" />
          </section>
        </>
      ) : (
        <>
          <section className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            <ScoreCard
              label="Top Match"
              value={matches[0]?.feasibility_score || 0}
              tone="emerald"
            />
            <ScoreCard
              label="Avg. Feasibility"
              value={averageFeasibility}
              tone="indigo"
            />
            <ScoreCard
              label="Matched Startups"
              value={matches.length}
              tone="amber"
            />
            <ScoreCard label="Active Chats" value="0" tone="emerald" />
          </section>

          <section className="mt-6 grid gap-6 xl:grid-cols-[1.12fr_0.88fr]">
            <div className="card p-6">
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="font-display text-2xl font-semibold">
                    Recommended Matches
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Startups filtered by your preferences.
                  </p>
                </div>

                <Link to="/investor/marketplace">
                  <Button variant="secondary">
                    Browse All
                    <ArrowRight size={16} />
                  </Button>
                </Link>
              </div>

              {topMatches.length === 0 ? (
                <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-8 text-center">
                  <h3 className="font-display text-2xl font-semibold">
                    No matches yet
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-slate-500">
                    Publish concepts from a founder account or loosen your
                    investor preferences.
                  </p>

                  <Link to="/investor/preferences">
                    <Button className="mt-6 bg-[#07120D] hover:bg-black">
                      Edit Preferences
                      <ArrowRight size={16} />
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {topMatches.map((startup) => (
                    <article
                      key={startup.id}
                      className="rounded-[28px] border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-900/5"
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <div className="flex flex-wrap gap-2">
                            <Badge variant="info">{startup.category}</Badge>
                            <Badge variant="success">
                              {startup.feasibility_score} Feasibility
                            </Badge>
                            <Badge variant="warning">
                              {startup.risk_level?.toUpperCase()} Risk
                            </Badge>
                          </div>

                          <h3 className="mt-4 font-display text-2xl font-semibold">
                            {startup.name}
                          </h3>

                          <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-500">
                            {startup.pitch_summary || startup.solution}
                          </p>
                        </div>

                        <Link to={`/investor/startups/${startup.id}`}>
                          <Button variant="secondary">
                            Review
                            <ArrowRight size={16} />
                          </Button>
                        </Link>
                      </div>

                      <div className="mt-5 grid gap-3 sm:grid-cols-3">
                        <div className="rounded-2xl bg-[#F0FFE3] p-4">
                          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
                            Investment
                          </p>
                          <p className="mt-2 text-sm font-bold text-emerald-950">
                            NPR{" "}
                            {Number(
                              startup.required_investment,
                            ).toLocaleString()}
                          </p>
                        </div>

                        <div className="rounded-2xl bg-slate-50 p-4">
                          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                            Location
                          </p>
                          <p className="mt-2 text-sm font-bold">
                            {startup.location}
                          </p>
                        </div>

                        <div className="rounded-2xl bg-slate-50 p-4">
                          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                            Stage
                          </p>
                          <p className="mt-2 text-sm font-bold">
                            {startup.stage}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="card p-6">
                <h2 className="font-display text-2xl font-semibold">
                  Quick Actions
                </h2>

                <div className="mt-5 grid gap-3">
                  {[
                    [
                      "/investor/marketplace",
                      Compass,
                      "Browse Marketplace",
                      "Find published startup concepts.",
                    ],
                    [
                      "/investor/watchlist",
                      Bookmark,
                      "View Watchlist",
                      "Review saved opportunities.",
                    ],
                    [
                      "/messages",
                      MessageCircle,
                      "Open Deal Chats",
                      "Continue founder conversations.",
                    ],
                  ].map(([href, Icon, title, subtitle]) => (
                    <Link key={href} to={href}>
                      <button className="flex w-full items-center justify-between rounded-[22px] border border-slate-200 bg-slate-50 p-4 text-left transition hover:border-slate-300 hover:bg-white">
                        <span className="flex items-center gap-3">
                          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#07120D] text-[#A7F36F]">
                            <Icon size={18} />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold">
                              {title}
                            </span>
                            <span className="mt-1 block text-xs text-slate-500">
                              {subtitle}
                            </span>
                          </span>
                        </span>
                        <ArrowRight size={16} className="text-slate-400" />
                      </button>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-[30px] bg-[#07120D] p-6 text-white shadow-xl shadow-slate-900/10">
                <LineChart size={24} className="text-[#A7F36F]" />
                <h3 className="mt-5 font-display text-2xl font-semibold">
                  Data-led review
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/55">
                  Compare feasibility, readiness, risk, and impact before
                  starting founder conversations.
                </p>
              </div>

              <div className="rounded-[30px] bg-[#F0FFE3] p-6">
                <Handshake size={24} className="text-emerald-800" />
                <h3 className="mt-5 font-display text-2xl font-semibold">
                  Focused deal flow
                </h3>
                <p className="mt-3 text-sm leading-7 text-emerald-950/70">
                  Each conversation is tied to one startup concept, avoiding
                  vague pitches.
                </p>
              </div>
            </div>
          </section>
        </>
      )}
    </AppLayout>
  );
}

export default InvestorDashboardPage;
