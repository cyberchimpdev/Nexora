import {
  ArrowLeft,
  BarChart3,
  CircleDollarSign,
  MessageCircle,
  Send,
  ShieldAlert,
  Sparkles,
  Target,
} from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import AppLayout from "../components/common/AppLayout";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import ScoreCard from "../components/common/ScoreCard";
import { getStartup, togglePublishStartup } from "../services/startupService";

function riskVariant(risk) {
  if (risk === "low") return "success";
  if (risk === "high") return "danger";
  return "warning";
}

function ConceptDetailPage() {
  const { id } = useParams();

  const [concept, setConcept] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadConcept() {
      try {
        const data = await getStartup(id);
        setConcept(data);
      } catch {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    }

    loadConcept();
  }, [id]);

  const handleTogglePublish = async () => {
    setSaving(true);
    setError("");

    try {
      const updated = await togglePublishStartup(concept.id);
      setConcept(updated);
    } catch {
      setError("Failed to update publish status.");
    } finally {
      setSaving(false);
    }
  };

  if (notFound) {
    return <Navigate to="/entrepreneur/concepts" replace />;
  }

  if (loading) {
    return (
      <AppLayout
        title="Loading Concept"
        description="Fetching startup details."
      >
        <div className="h-96 animate-pulse rounded-[34px] border border-slate-200 bg-white" />
      </AppLayout>
    );
  }

  const report = concept.ai_report || {};

  return (
    <AppLayout
      title={concept.name}
      description="Review your full startup concept and investor-readiness report."
    >
      <Link
        to="/entrepreneur/concepts"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-slate-950"
      >
        <ArrowLeft size={16} />
        Back to concepts
      </Link>

      {error ? (
        <div className="mb-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">
          {error}
        </div>
      ) : null}

      <section className="relative overflow-hidden rounded-[34px] bg-[#07120D] p-6 text-white shadow-xl shadow-slate-900/10 sm:p-8">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#A7F36F]/15 blur-[90px]" />

        <div className="relative z-10 grid gap-8 xl:grid-cols-[1fr_0.42fr] xl:items-center">
          <div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="info">{concept.category}</Badge>
              <Badge variant={riskVariant(concept.risk_level)}>
                {concept.risk_level?.toUpperCase()} Risk
              </Badge>
              <Badge variant={concept.is_published ? "success" : "neutral"}>
                {concept.is_published ? "Published" : "Draft"}
              </Badge>
              <Badge variant="neutral">{concept.stage}</Badge>
            </div>

            <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              {concept.name}
            </h1>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/58">
              {concept.pitch_summary || concept.solution}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button
                disabled={saving}
                onClick={handleTogglePublish}
                className="bg-[#A7F36F] text-black hover:bg-[#8EEA5A]"
              >
                <Send size={17} />
                {concept.is_published ? "Unpublish" : "Publish to Marketplace"}
              </Button>

              <Link to="/messages">
                <Button variant="secondary">
                  <MessageCircle size={17} />
                  View Conversations
                </Button>
              </Link>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/6 p-5 backdrop-blur">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/35">
              Funding Overview
            </p>

            <p className="mt-3 font-display text-4xl font-semibold text-[#A7F36F]">
              NPR {Number(concept.required_investment).toLocaleString()}
            </p>

            <div className="mt-5 rounded-2xl bg-white/6 p-4">
              <p className="text-xs text-white/40">Available budget</p>
              <p className="mt-1 text-lg font-semibold">
                NPR {Number(concept.available_budget).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <ScoreCard label="Feasibility" value={concept.feasibility_score} />
        <ScoreCard label="Market" value={concept.market_score} tone="indigo" />
        <ScoreCard
          label="Readiness"
          value={concept.investment_readiness_score}
          tone="amber"
        />
        <ScoreCard label="Impact" value={concept.impact_score} />
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_0.8fr]">
        <div className="card p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-2xl bg-[#07120D] p-3 text-[#A7F36F]">
              <LightIcon />
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold">
                Problem & Solution
              </h2>
              <p className="text-sm text-slate-500">
                Core business logic behind the concept.
              </p>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Problem
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                {concept.problem}
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Solution
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                {concept.solution}
              </p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-700">
              <CircleDollarSign size={22} />
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold">
                Use of Funds
              </h2>
              <p className="text-sm text-slate-500">
                How the requested capital supports execution.
              </p>
            </div>
          </div>

          <p className="rounded-3xl bg-[#F0FFE3] p-5 text-sm leading-7 text-emerald-950/80">
            {concept.use_of_funds || "No use-of-funds description provided."}
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Location
              </p>
              <p className="mt-2 text-sm font-bold">{concept.location}</p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Stage
              </p>
              <p className="mt-2 text-sm font-bold">{concept.stage}</p>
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
                    Concise explanation for investor review.
                  </p>
                </div>
              </div>

              <p className="text-sm leading-7 text-slate-600">
                {report.investor_summary || concept.pitch_summary}
              </p>

              <div className="mt-5 rounded-3xl bg-[#F0FFE3] p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
                  One-line pitch
                </p>
                <p className="mt-2 text-sm leading-7 text-emerald-950/80">
                  {report.one_line_pitch || concept.pitch_summary}
                </p>
              </div>
            </div>

            <div className="card p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-700">
                  <BarChart3 size={22} />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold">
                    Revenue Model
                  </h2>
                  <p className="text-sm text-slate-500">
                    Monetization assumptions from analysis.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  ["Primary", report.revenue_model?.primary],
                  ["Secondary", report.revenue_model?.secondary],
                  [
                    "Expected monthly revenue",
                    report.revenue_model?.expected_monthly_revenue,
                  ],
                  ["Assumption", report.revenue_model?.assumption],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      {label}
                    </p>
                    <p className="mt-2 text-sm font-medium leading-6 text-slate-700">
                      {value || "Not provided"}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mt-6 grid gap-6 xl:grid-cols-2">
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
                    Risk items and mitigation steps.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {report.risk_analysis?.map((risk) => (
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

            <div className="card p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-2xl bg-[#F0FFE3] p-3 text-emerald-700">
                  <Target size={22} />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold">
                    Budget Breakdown
                  </h2>
                  <p className="text-sm text-slate-500">
                    Suggested first-use allocation.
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

          <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_1.15fr]">
            <div className="card p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-2xl bg-[#07120D] p-3 text-[#A7F36F]">
                  <Sparkles size={22} />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold">
                    SDG Impact
                  </h2>
                  <p className="text-sm text-slate-500">
                    Local entrepreneurship contribution.
                  </p>
                </div>
              </div>

              <div className="rounded-3xl bg-[#F0FFE3] p-5">
                <p className="text-sm font-semibold text-emerald-900">
                  {report.sdg_impact?.primary_sdg}
                </p>
                <p className="mt-3 text-sm leading-7 text-emerald-900/75">
                  {report.sdg_impact?.impact_reason}
                </p>
              </div>
            </div>

            <div className="card p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-700">
                  <Target size={22} />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold">
                    7-Day Action Plan
                  </h2>
                  <p className="text-sm text-slate-500">
                    Immediate execution checklist.
                  </p>
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                {report.seven_day_action_plan?.map((step, index) => (
                  <div
                    key={step}
                    className="flex gap-3 rounded-[22px] bg-slate-50 p-4"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#07120D] text-xs font-semibold text-[#A7F36F]">
                      {index + 1}
                    </span>

                    <p className="text-sm leading-6 text-slate-600">{step}</p>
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

function LightIcon() {
  return <Sparkles size={22} />;
}

export default ConceptDetailPage;
