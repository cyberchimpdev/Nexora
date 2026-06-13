import {
  ArrowLeft,
  Bookmark,
  CircleDollarSign,
  MessageCircle,
  ShieldAlert,
  Sparkles,
  Target,
  UserRound,
} from "lucide-react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

import AppLayout from "../components/common/AppLayout";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import { getStartup } from "../services/startupService";
import { addToWatchlist } from "../services/investorService";
import { startConversation } from "../services/chatService";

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

function StartupDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [startup, setStartup] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [actionLoading, setActionLoading] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    async function loadStartup() {
      setLoading(true);
      setError("");
      setNotice("");

      try {
        const data = await getStartup(id);
        setStartup(data);
      } catch {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    }

    loadStartup();
  }, [id]);

  const validationScore = useMemo(() => {
    if (!startup) return 0;

    const scores = [
      Number(startup.feasibility_score || 0),
      Number(startup.investment_readiness_score || 0),
      Number(startup.market_score || 0),
    ].filter((score) => score > 0);

    if (!scores.length) return Number(startup.feasibility_score || 0);

    return Math.round(
      scores.reduce((total, score) => total + score, 0) / scores.length,
    );
  }, [startup]);

  const founderId = useMemo(() => {
    if (!startup) return null;

    return (
      startup.founder ||
      startup.founder_id ||
      startup.entrepreneur ||
      startup.entrepreneur_id ||
      startup.user ||
      startup.user_id ||
      null
    );
  }, [startup]);

  const handleWatchlist = async () => {
    if (!startup?.id || actionLoading) return;

    setActionLoading("watchlist");
    setError("");
    setNotice("");

    try {
      await addToWatchlist(startup.id);
      setNotice("Startup added to watchlist.");
    } catch (err) {
      setError(
        err?.response?.data?.detail || "Failed to add startup to watchlist.",
      );
    } finally {
      setActionLoading("");
    }
  };

  const handleStartChat = async () => {
    if (!startup?.id || actionLoading) return;

    setActionLoading("chat");
    setError("");
    setNotice("");

    try {
      await startConversation({
        startup: startup.id,
        message:
          "Hi, I'm interested in your startup concept. Can you share more about your solution, customer validation, and use of funds?",
      });

      navigate("/messages");
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to start conversation.");
    } finally {
      setActionLoading("");
    }
  };

  const openFounderProfile = () => {
    if (!founderId) {
      setError("Founder profile is not available for this startup.");
      return;
    }

    navigate(`/profile/${founderId}`);
  };

  if (notFound) return <Navigate to="/investor/marketplace" replace />;

  if (loading) {
    return (
      <AppLayout
        title="Loading Startup"
        description="Fetching startup profile."
      >
        <div className="h-96 animate-pulse rounded-[2.5rem] border border-[var(--border-soft)] bg-[var(--panel)]" />
      </AppLayout>
    );
  }

  const publicSummary =
    startup.pitch_summary ||
    startup.problem ||
    "Founder has not added a short public summary yet.";

  return (
    <AppLayout
      title={startup.name || "Startup Detail"}
      description="Review startup opportunity signals and start a founder conversation."
    >
      <Link
        to="/investor/marketplace"
        className="mb-6 inline-flex items-center gap-2 text-sm font-black text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
      >
        <ArrowLeft size={16} />
        Back to marketplace
      </Link>

      {error && (
        <div className="mb-6 rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm font-bold text-rose-500">
          {error}
        </div>
      )}

      {notice && (
        <div className="mb-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm font-bold text-emerald-500">
          {notice}
        </div>
      )}

      <motion.section
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative overflow-hidden rounded-[2.5rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm sm:p-8"
      >
        <div className="pointer-events-none absolute right-[-8rem] top-[-8rem] h-80 w-80 rounded-full bg-[#A7F36F]/20 blur-[120px]" />

        <div className="relative grid gap-8 xl:grid-cols-[1fr_0.36fr] xl:items-center">
          <div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="info">{startup.category || "Startup"}</Badge>

              <Badge variant={riskVariant(startup.risk_level)}>
                {(startup.risk_level || "medium").toUpperCase()} Risk
              </Badge>

              <Badge variant="success">{startup.stage || "Early"}</Badge>
            </div>

            <h1 className="mt-5 max-w-4xl font-display text-4xl font-black leading-tight tracking-[-0.06em] text-[var(--text-primary)] sm:text-5xl">
              {startup.name || "Untitled Startup"}
            </h1>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--text-secondary)]">
              {publicSummary}
            </p>

            <button
              type="button"
              onClick={openFounderProfile}
              className="mt-6 flex w-fit items-center gap-3 rounded-2xl border border-[var(--border-soft)] bg-[var(--panel-soft)] px-4 py-3 transition hover:border-[#A7F36F] hover:bg-[#A7F36F]/10"
            >
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#A7F36F] text-black">
                <UserRound size={18} />
              </div>

              <div className="text-left">
                <p className="text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">
                  Founder
                </p>

                <p className="text-sm font-black text-[var(--text-primary)]">
                  {startup.entrepreneur_name ||
                    startup.founder_name ||
                    startup.user_name ||
                    "View Founder Profile"}
                </p>
              </div>
            </button>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button
                disabled={actionLoading === "chat"}
                onClick={handleStartChat}
                className="bg-[#A7F36F] text-black hover:bg-white"
              >
                <MessageCircle size={17} />
                {actionLoading === "chat" ? "Starting..." : "Chat with Founder"}
              </Button>

              <Button
                variant="secondary"
                disabled={actionLoading === "watchlist"}
                onClick={handleWatchlist}
              >
                <Bookmark size={17} />
                {actionLoading === "watchlist" ? "Adding..." : "Save Startup"}
              </Button>
            </div>
          </div>

          <div className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-5 text-center">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[var(--text-secondary)]">
              Validation Score
            </p>

            <p className="mt-4 font-display text-6xl font-black tracking-[-0.08em] text-[#A7F36F]">
              {validationScore}
            </p>

            <p className="mt-2 text-sm font-bold text-[var(--text-secondary)]">
              Ask founder for deeper execution details.
            </p>
          </div>
        </div>
      </motion.section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_0.78fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm"
        >
          <div className="mb-5 flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#A7F36F] text-black">
              <Sparkles size={21} />
            </div>

            <div>
              <h2 className="font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
                Opportunity Snapshot
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                Public teaser only. Solution details are reserved for chat.
              </p>
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-5">
            <p className="text-xs font-black uppercase tracking-wide text-emerald-500">
              Problem / Opportunity
            </p>

            <p className="mt-3 line-clamp-5 text-sm leading-7 text-[var(--text-secondary)]">
              {startup.problem ||
                startup.pitch_summary ||
                "Problem or opportunity statement not provided."}
            </p>
          </div>

          <p className="mt-5 rounded-[1.5rem] border border-[var(--border-soft)] bg-[#A7F36F]/12 p-4 text-sm font-semibold leading-7 text-[var(--text-secondary)]">
            The solution, revenue assumptions, customer proof, execution plan,
            and detailed AI report are intentionally kept for founder
            conversation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm"
        >
          <div className="mb-5 flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#A7F36F] text-black">
              <CircleDollarSign size={21} />
            </div>

            <div>
              <h2 className="font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
                Funding Snapshot
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                High-level capital signal.
              </p>
            </div>
          </div>

          <div className="rounded-[1.75rem] bg-[#A7F36F] p-6 text-black">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-black/50">
              Required Funding
            </p>

            <p className="mt-3 font-display text-5xl font-black tracking-[-0.08em]">
              {formatMoney(startup.required_investment)}
            </p>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-[1.5rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-4">
              <p className="text-xs font-black uppercase tracking-wide text-[var(--text-secondary)]">
                Location
              </p>

              <p className="mt-2 text-sm font-black text-[var(--text-primary)]">
                {startup.location || "Not specified"}
              </p>
            </div>

            <div className="rounded-[1.5rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-4">
              <p className="text-xs font-black uppercase tracking-wide text-[var(--text-secondary)]">
                Risk
              </p>

              <p className="mt-2 text-sm font-black capitalize text-[var(--text-primary)]">
                {startup.risk_level || "Medium"}
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-[1.5rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-5">
            <div className="flex items-start gap-3">
              <ShieldAlert
                size={20}
                className="mt-0.5 shrink-0 text-amber-500"
              />

              <p className="text-sm leading-7 text-[var(--text-secondary)]">
                Use of funds is not public here. Ask the founder about spending
                priority, timeline, and expected milestones in chat.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="mt-6 rounded-[2.5rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 text-center shadow-sm sm:p-8"
      >
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#A7F36F] text-black">
          <Target size={24} />
        </div>

        <h2 className="mx-auto mt-5 max-w-2xl font-display text-3xl font-black leading-tight tracking-[-0.06em] text-[var(--text-primary)] sm:text-4xl">
          Need the solution details?
        </h2>

        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[var(--text-secondary)]">
          Start a conversation to request the solution model, customer proof,
          revenue logic, execution timeline, and detailed use of funds.
        </p>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            disabled={actionLoading === "chat"}
            onClick={handleStartChat}
            className="bg-[#A7F36F] text-black hover:bg-white"
          >
            <MessageCircle size={17} />
            {actionLoading === "chat" ? "Starting..." : "Chat with Founder"}
          </Button>

          <Button
            variant="secondary"
            disabled={actionLoading === "watchlist"}
            onClick={handleWatchlist}
          >
            <Bookmark size={17} />
            {actionLoading === "watchlist" ? "Adding..." : "Save Startup"}
          </Button>
        </div>
      </motion.section>
    </AppLayout>
  );
}

export default StartupDetailPage;
