import { ArrowRight, Bookmark, Eye, MessageCircle, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import AppLayout from "../components/common/AppLayout";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import { getWatchlist, removeFromWatchlist } from "../services/investorService";

function riskVariant(risk) {
  if (risk === "low") return "success";
  if (risk === "high") return "danger";
  return "warning";
}

function formatMoney(value) {
  const amount = Number(value || 0);

  if (amount >= 100000) return `NPR ${(amount / 100000).toFixed(1)}L`;
  if (amount >= 1000) return `NPR ${(amount / 1000).toFixed(0)}K`;

  return `NPR ${amount.toLocaleString()}`;
}

function SignalBox({ label, value, accent = false }) {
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

function WatchlistPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);
  const [error, setError] = useState("");

  async function loadWatchlist() {
    setLoading(true);
    setError("");

    try {
      const data = await getWatchlist();
      setItems(data);
    } catch {
      setError("Failed to load watchlist.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadWatchlist();
  }, []);

  const handleRemove = async (watchlistId) => {
    setActionId(watchlistId);
    setError("");

    try {
      await removeFromWatchlist(watchlistId);
      setItems((current) => current.filter((item) => item.id !== watchlistId));
    } catch {
      setError("Failed to remove startup from watchlist.");
    } finally {
      setActionId(null);
    }
  };

  const highFeasibilityCount = items.filter(
    (item) => Number(item.startup_detail?.feasibility_score || 0) >= 80,
  ).length;

  return (
    <AppLayout
      title="Watchlist"
      description="Track saved startup teasers and return when ready to chat."
    >
      <motion.section
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative overflow-hidden rounded-[2.5rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm sm:p-8"
      >
        <div className="pointer-events-none absolute right-[-7rem] top-[-7rem] h-72 w-72 rounded-full bg-[#A7F36F]/20 blur-[110px]" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Badge variant="success">Saved Deal Flow</Badge>

            <h1 className="mt-5 max-w-4xl font-display text-4xl font-black leading-tight tracking-[-0.06em] text-[var(--text-primary)] sm:text-5xl">
              Keep promising startups close.
            </h1>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--text-secondary)]">
              Save interesting opportunities, review concise signals, and start
              founder conversations when ready.
            </p>
          </div>

          <Link to="/investor/marketplace">
            <Button className="bg-[#A7F36F] text-black hover:bg-white">
              Open Marketplace
              <ArrowRight size={17} />
            </Button>
          </Link>
        </div>
      </motion.section>

      <section className="mt-6 rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm">
        <h2 className="font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
          Watchlist Overview
        </h2>

        <div className="mt-5 grid gap-3 md:grid-cols-3">
          <SignalBox label="Saved Startups" value={items.length} accent />
          <SignalBox label="High Feasibility" value={highFeasibilityCount} />
          <SignalBox label="Review Queue" value={items.length} />
        </div>
      </section>

      {error && (
        <div className="mt-6 rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm font-bold text-rose-500">
          {error}
        </div>
      )}

      {loading ? (
        <section className="mt-6 space-y-4">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-72 animate-pulse rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)]"
            />
          ))}
        </section>
      ) : items.length === 0 ? (
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 rounded-[2.5rem] border border-[var(--border-soft)] bg-[var(--panel)] p-10 text-center shadow-sm"
        >
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-[#A7F36F] text-black">
            <Bookmark size={28} />
          </div>

          <h2 className="mt-5 font-display text-3xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
            Watchlist is empty
          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[var(--text-secondary)]">
            Add startups from the marketplace to build your investor review
            queue.
          </p>

          <Link to="/investor/marketplace">
            <Button className="mt-6 bg-[#A7F36F] text-black hover:bg-white">
              Browse Marketplace
              <ArrowRight size={17} />
            </Button>
          </Link>
        </motion.section>
      ) : (
        <section className="mt-6 space-y-4">
          {items.map((item, index) => {
            const startup = item.startup_detail;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="info">
                        {startup.category || "Startup"}
                      </Badge>
                      <Badge variant={riskVariant(startup.risk_level)}>
                        {(startup.risk_level || "medium").toUpperCase()} Risk
                      </Badge>
                      <Badge variant="neutral">
                        {startup.stage || "Early"}
                      </Badge>
                    </div>

                    <h2 className="mt-5 font-display text-3xl font-black leading-tight tracking-[-0.06em] text-[var(--text-primary)]">
                      {startup.name}
                    </h2>

                    <p className="mt-3 line-clamp-2 max-w-4xl text-sm leading-7 text-[var(--text-secondary)]">
                      {startup.pitch_summary ||
                        startup.problem ||
                        "Founder has not added a public teaser yet."}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
                    <Link to={`/investor/startups/${startup.id}`}>
                      <Button variant="secondary" className="w-full">
                        <Eye size={17} />
                        Review
                      </Button>
                    </Link>

                    <Link to={`/messages?startup=${startup.id}`}>
                      <Button className="w-full bg-[#A7F36F] text-black hover:bg-white">
                        <MessageCircle size={17} />
                        Chat
                      </Button>
                    </Link>

                    <Button
                      variant="danger"
                      disabled={actionId === item.id}
                      onClick={() => handleRemove(item.id)}
                      className="w-full"
                    >
                      <Trash2 size={17} />
                      Remove
                    </Button>
                  </div>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  <SignalBox
                    label="Score"
                    value={startup.feasibility_score || 0}
                    accent
                  />
                  <SignalBox
                    label="Funding"
                    value={formatMoney(startup.required_investment)}
                    accent
                  />
                  <SignalBox
                    label="Location"
                    value={startup.location || "N/A"}
                  />
                  <SignalBox label="Stage" value={startup.stage || "Early"} />
                </div>

                <div className="mt-5 rounded-[1.5rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-4">
                  <p className="text-xs font-semibold leading-5 text-[var(--text-secondary)]">
                    Solution, use of funds, revenue assumptions, customer proof,
                    and detailed AI report are reserved for founder
                    conversation.
                  </p>
                </div>
              </motion.article>
            );
          })}
        </section>
      )}
    </AppLayout>
  );
}

export default WatchlistPage;
