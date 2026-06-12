import {
  ArrowRight,
  Bookmark,
  Compass,
  MessageCircle,
  SlidersHorizontal,
  WalletCards,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

import AppLayout from "../components/common/AppLayout";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import {
  getInvestorMatches,
  getInvestorPreferences,
} from "../services/investorService";

function formatMoney(value) {
  const amount = Number(value || 0);

  if (amount >= 100000) return `NPR ${(amount / 100000).toFixed(1)}L`;
  if (amount >= 1000) return `NPR ${(amount / 1000).toFixed(0)}K`;

  return `NPR ${amount.toLocaleString()}`;
}

function Reveal({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function SignalItem({ label, value, accent = false }) {
  return (
    <div
      className={`rounded-[1.25rem] border p-4 ${
        accent
          ? "border-[#A7F36F]/40 bg-[#A7F36F]/12"
          : "border-[var(--border-soft)] bg-[var(--panel-soft)]"
      }`}
    >
      <p
        className={`text-xs font-black uppercase tracking-wide ${
          accent ? "text-emerald-500" : "text-[var(--text-secondary)]"
        }`}
      >
        {label}
      </p>
      <p className="mt-1 font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
        {value}
      </p>
    </div>
  );
}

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
    ? `NPR ${Number(preferences.min_budget).toLocaleString()}–${Number(
        preferences.max_budget,
      ).toLocaleString()} · ${
        preferences.preferred_categories?.join(", ") || "Any category"
      } · ${preferences.max_risk_level} risk · ${
        preferences.min_feasibility_score
      }+ score`
    : "Set preferences to improve matching.";

  return (
    <AppLayout
      title="Investor Workspace"
      description="Review startup teasers and start founder conversations."
    >
      {error && (
        <div className="mb-6 rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm font-bold text-rose-500">
          {error}
        </div>
      )}

      <motion.section
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative overflow-hidden rounded-[2.5rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm sm:p-8"
      >
        <div className="pointer-events-none absolute right-[-7rem] top-[-7rem] h-72 w-72 rounded-full bg-[#A7F36F]/20 blur-[110px]" />

        <div className="relative">
          <Badge variant="success">Investor Mode</Badge>

          <h1 className="mt-5 max-w-4xl font-display text-4xl font-black leading-tight tracking-[-0.06em] text-[var(--text-primary)] sm:text-5xl">
            Find startups worth a closer conversation.
          </h1>

          <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--text-secondary)]">
            Review concise startup signals first. Open details or message
            founders only when the concept matches your investment thesis.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link to="/investor/marketplace">
              <Button className="bg-[#A7F36F] text-black hover:bg-white">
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
      </motion.section>

      {loading ? (
        <div className="mt-6 space-y-6">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-56 animate-pulse rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)]"
            />
          ))}
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          <Reveal>
            <section className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#A7F36F] text-black">
                  <WalletCards size={21} />
                </div>

                <div>
                  <h2 className="font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
                    Preference Snapshot
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Current matching logic.
                  </p>
                </div>
              </div>

              <p className="rounded-[1.5rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-5 text-sm font-semibold leading-7 text-[var(--text-secondary)]">
                {preferenceSummary}
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm">
              <div className="mb-5">
                <h2 className="font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
                  Investor Overview
                </h2>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  High-level activity only. Detailed analysis stays inside
                  startup review and founder chat.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <SignalItem
                  label="Top Match"
                  value={matches[0]?.feasibility_score || 0}
                  accent
                />
                <SignalItem label="Average Score" value={averageFeasibility} />
                <SignalItem label="Matched Startups" value={matches.length} />
                <SignalItem label="Active Chats" value="0" />
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm">
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
                    Matched Startup Teasers
                  </h2>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    One startup at a time. Enough detail to decide whether to
                    review or chat.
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
                <div className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-8 text-center">
                  <h3 className="font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
                    No matches yet
                  </h3>

                  <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-[var(--text-secondary)]">
                    Update your preferences or wait for founders to publish
                    matching startup concepts.
                  </p>

                  <Link to="/investor/preferences">
                    <Button className="mt-6 bg-[#A7F36F] text-black hover:bg-white">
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
                      className="rounded-[1.75rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-5 transition hover:-translate-y-0.5 hover:bg-[var(--panel)] hover:shadow-sm"
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <div className="flex flex-wrap gap-2">
                            <Badge variant="info">
                              {startup.category || "Startup"}
                            </Badge>
                            <Badge variant="success">
                              {startup.feasibility_score || 0} Score
                            </Badge>
                            <Badge variant="warning">
                              {(startup.risk_level || "medium").toUpperCase()}{" "}
                              Risk
                            </Badge>
                          </div>

                          <h3 className="mt-4 font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
                            {startup.name}
                          </h3>

                          <p className="mt-2 line-clamp-2 max-w-2xl text-sm leading-7 text-[var(--text-secondary)]">
                            {startup.pitch_summary ||
                              startup.problem ||
                              "Founder has not added a short public summary yet."}
                          </p>
                        </div>

                        <Link to={`/investor/startups/${startup.id}`}>
                          <Button variant="secondary">
                            Review
                            <ArrowRight size={16} />
                          </Button>
                        </Link>
                      </div>

                      <div className="mt-5 grid gap-3 sm:grid-cols-4">
                        <SignalItem
                          label="Score"
                          value={startup.feasibility_score || 0}
                          accent
                        />
                        <SignalItem
                          label="Funding"
                          value={formatMoney(startup.required_investment)}
                        />
                        <SignalItem
                          label="Stage"
                          value={startup.stage || "Early"}
                        />
                        <SignalItem
                          label="Location"
                          value={startup.location || "N/A"}
                        />
                      </div>

                      <div className="mt-5 flex flex-col gap-3 border-t border-[var(--border-soft)] pt-5 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-xs font-semibold leading-5 text-[var(--text-secondary)]">
                          Solution, use of funds, revenue logic, and customer
                          proof are reserved for founder conversation.
                        </p>

                        <Link
                          to={`/messages?startup=${startup.id}`}
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#A7F36F] px-4 py-2 text-sm font-black text-black transition hover:bg-white"
                        >
                          <MessageCircle size={15} />
                          Chat
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </Reveal>

          <Reveal>
            <section className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm">
              <h2 className="font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
                Quick Actions
              </h2>

              <div className="mt-5 space-y-3">
                {[
                  [
                    "/investor/marketplace",
                    Compass,
                    "Browse Marketplace",
                    "Find startup teasers.",
                  ],
                  [
                    "/investor/preferences",
                    SlidersHorizontal,
                    "Update Preferences",
                    "Improve matching quality.",
                  ],
                  [
                    "/investor/watchlist",
                    Bookmark,
                    "View Watchlist",
                    "Revisit saved concepts.",
                  ],
                  [
                    "/messages",
                    MessageCircle,
                    "Open Chats",
                    "Ask founder questions.",
                  ],
                ].map(([href, Icon, title, subtitle]) => (
                  <Link key={href} to={href}>
                    <button className="flex w-full items-center justify-between rounded-[1.5rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-4 text-left transition hover:-translate-y-0.5 hover:bg-[var(--panel)]">
                      <span className="flex items-center gap-3">
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#A7F36F] text-black">
                          <Icon size={18} />
                        </span>

                        <span>
                          <span className="block text-sm font-black text-[var(--text-primary)]">
                            {title}
                          </span>
                          <span className="mt-1 block text-xs text-[var(--text-secondary)]">
                            {subtitle}
                          </span>
                        </span>
                      </span>

                      <ArrowRight
                        size={16}
                        className="text-[var(--text-secondary)]"
                      />
                    </button>
                  </Link>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm">
              <h2 className="font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
                Ask Before You Commit
              </h2>

              <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                Use chat to ask about the hidden parts: solution model, use of
                funds, revenue assumptions, customer proof, supplier access, and
                execution timeline.
              </p>
            </section>
          </Reveal>
        </div>
      )}
    </AppLayout>
  );
}

export default InvestorDashboardPage;
