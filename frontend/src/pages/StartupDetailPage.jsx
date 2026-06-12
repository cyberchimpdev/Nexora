import {
  ArrowLeft,
  Bookmark,
  CircleDollarSign,
  MessageCircle,
  ShieldAlert,
  Sparkles,
  Target,
} from "lucide-react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import AppLayout from "../components/common/AppLayout";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import ScoreCard from "../components/common/ScoreCard";
import { getStartup } from "../services/startupService";
import { addToWatchlist } from "../services/investorService";
import { startConversation } from "../services/chatService";

function riskVariant(risk) {
  if (risk === "low") return "success";
  if (risk === "high") return "danger";
  return "warning";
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

  const handleWatchlist = async () => {
    setActionLoading("watchlist");
    setError("");
    setNotice("");

    try {
      await addToWatchlist(startup.id);
      setNotice("Startup added to watchlist.");
    } catch (err) {
      setError(
        err.response?.data?.detail || "Failed to add startup to watchlist.",
      );
    } finally {
      setActionLoading("");
    }
  };

  const handleStartChat = async () => {
    setActionLoading("chat");
    setError("");
    setNotice("");

    try {
      await startConversation({
        startup: startup.id,
        message:
          "Hi, I'm interested in your startup concept. Can you explain your use of funds?",
      });
      navigate("/messages");
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to start conversation.");
    } finally {
      setActionLoading("");
    }
  };

  if (notFound) return <Navigate to="/investor/marketplace" replace />;

  if (loading) {
    return (
      <AppLayout
        title="Loading Startup"
        description="Fetching startup details."
      >
        <div className="h-96 animate-pulse rounded-[34px] border border-slate-200 bg-white" />
      </AppLayout>
    );
  }

  const report = startup.ai_report || {};

  return (
    <AppLayout
      title={startup.name}
      description="Review startup details, funding need, scores, and deal-readiness."
    >
      <Link
        to="/investor/marketplace"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-slate-950"
      >
        <ArrowLeft size={16} />
        Back to marketplace
      </Link>

      {error ? (
        <div className="mb-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">
          {error}
        </div>
      ) : null}

      {notice ? (
        <div className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
          {notice}
        </div>
      ) : null}

      <section className="relative overflow-hidden rounded-[34px] bg-[#07120D] p-6 text-white shadow-xl shadow-slate-900/10 sm:p-8 soft-shadow">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#A7F36F]/15 blur-[90px]" />

        <div className="relative z-10 grid gap-8 xl:grid-cols-[1fr_0.42fr] xl:items-center">
          <div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="info">{startup.category}</Badge>
              <Badge variant={riskVariant(startup.risk_level)}>
                {startup.risk_level?.toUpperCase()} Risk
              </Badge>
              <Badge variant="success">{startup.stage}</Badge>
            </div>

            <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              {startup.name}
            </h1>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/58">
              {startup.pitch_summary || startup.solution}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button
                disabled={actionLoading === "chat"}
                onClick={handleStartChat}
                className="bg-[#A7F36F] text-black hover:bg-[#8EEA5A]"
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
                {actionLoading === "watchlist"
                  ? "Adding..."
                  : "Add to Watchlist"}
              </Button>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/6 p-5 backdrop-blur soft-shadow">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/35">
              Founder
            </p>
            <p className="mt-3 font-display text-3xl font-semibold text-[#A7F36F]">
              {startup.founder_name}
            </p>
            <p className="mt-4 text-sm leading-7 text-white/55">
              Review score, funding need, risk profile, and use of funds before
              opening a conversation.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <ScoreCard label="Feasibility" value={startup.feasibility_score} />
        <ScoreCard label="Market" value={startup.market_score} tone="indigo" />
        <ScoreCard
          label="Readiness"
          value={startup.investment_readiness_score}
          tone="amber"
        />
        <ScoreCard label="Impact" value={startup.impact_score} />
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_0.8fr]">
        <div className="card p-6 soft-shadow">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-2xl bg-[#07120D] p-3 text-[#A7F36F]">
              <Sparkles size={22} />
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold">
                Problem & Solution
              </h2>
              <p className="text-sm text-slate-500">
                Core startup opportunity.
              </p>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Problem
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                {startup.problem}
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Solution
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                {startup.solution}
              </p>
            </div>
          </div>
        </div>

        <div className="card p-6 soft-shadow">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-700">
              <CircleDollarSign size={22} />
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold">
                Funding Need
              </h2>
              <p className="text-sm text-slate-500">
                Requested investment and use of funds.
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-[#F0FFE3] p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
              Required investment
            </p>
            <p className="mt-2 font-display text-4xl font-semibold text-emerald-950">
              NPR {Number(startup.required_investment).toLocaleString()}
            </p>
          </div>

          <p className="mt-4 rounded-3xl bg-slate-50 p-5 text-sm leading-7 text-slate-600">
            {startup.use_of_funds || "Use of funds not provided."}
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Location
              </p>
              <p className="mt-2 text-sm font-bold">{startup.location}</p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Risk
              </p>
              <p className="mt-2 text-sm font-bold capitalize">
                {startup.risk_level}
              </p>
            </div>
          </div>
        </div>
      </section>

      {report && Object.keys(report).length > 0 ? (
        <>
          <section className="mt-6 grid gap-6 xl:grid-cols-2">
            <div className="card p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-2xl bg-[#07120D] p-3 text-[#A7F36F]">
                  <Sparkles size={22} />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold">
                    Investor Summary
                  </h2>
                  <p className="text-sm text-slate-500">
                    Why this concept may be worth review.
                  </p>
                </div>
              </div>

              <p className="text-sm leading-7 text-slate-600">
                {report.investor_summary || startup.pitch_summary}
              </p>
            </div>

            <div className="card p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-2xl bg-amber-50 p-3 text-amber-700">
                  <ShieldAlert size={22} />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold">
                    Risk Analysis
                  </h2>
                  <p className="text-sm text-slate-500">
                    Key concerns before investor contact.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {report.risk_analysis?.slice(0, 3).map((risk) => (
                  <div
                    key={`${risk.risk}-${risk.level}`}
                    className="rounded-3xl border border-slate-200 bg-slate-50 p-5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-sm font-semibold">{risk.risk}</h3>
                      <Badge
                        variant={
                          risk.level?.toLowerCase() === "low"
                            ? "success"
                            : risk.level?.toLowerCase() === "high"
                              ? "danger"
                              : "warning"
                        }
                      >
                        {risk.level}
                      </Badge>
                    </div>

                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {risk.mitigation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mt-6 grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
            <div className="card p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-700">
                  <Target size={22} />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold">
                    Target Customers
                  </h2>
                  <p className="text-sm text-slate-500">
                    Customer groups listed by founder.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {(startup.target_customers || []).map((customer) => (
                  <Badge key={customer} variant="neutral">
                    {customer}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="card p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-2xl bg-[#F0FFE3] p-3 text-emerald-700">
                  <BarIcon />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold">
                    Budget Breakdown
                  </h2>
                  <p className="text-sm text-slate-500">
                    First-use allocation from AI report.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {report.budget_breakdown?.map((item) => (
                  <div
                    key={`${item.item}-${item.cost}`}
                    className="flex items-center justify-between gap-4 rounded-2xl bg-slate-50 p-4"
                  >
                    <p className="text-sm font-semibold text-slate-700">
                      {item.item}
                    </p>
                    <p className="text-sm font-bold text-emerald-700">
                      {item.cost}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      ) : null}
    </AppLayout>
  );
}

function BarIcon() {
  return <Sparkles size={22} />;
}

export default StartupDetailPage;
