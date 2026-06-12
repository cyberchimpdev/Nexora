import { useMemo, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  CircleDollarSign,
  Lightbulb,
  ShieldAlert,
  Sparkles,
  Target,
} from "lucide-react";
import { Link, Navigate, useNavigate } from "react-router-dom";

import AppLayout from "../components/common/AppLayout";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import ScoreCard from "../components/common/ScoreCard";
import {
  createStartup,
  togglePublishStartup,
} from "../services/startupService";

function safeText(value, fallback = "Not provided") {
  if (value === null || value === undefined || value === "") return fallback;
  if (typeof value === "string") return value;
  if (typeof value === "number") return String(value);
  if (typeof value === "boolean") return value ? "Yes" : "No";

  if (Array.isArray(value)) {
    return value.map((item) => safeText(item)).join(", ");
  }

  if (typeof value === "object") {
    if (value.task) return safeText(value.task);
    if (value.risk) return safeText(value.risk);
    if (value.item) return safeText(value.item);
    if (value.title) return safeText(value.title);
    if (value.description) return safeText(value.description);
    if (value.name) return safeText(value.name);

    return Object.values(value)
      .map((item) => safeText(item))
      .filter(Boolean)
      .join(" - ");
  }

  return fallback;
}

function safeNumber(value, fallback = 0) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : fallback;
}

function money(value) {
  return `NPR ${safeNumber(value).toLocaleString()}`;
}

function safeArray(value) {
  return Array.isArray(value) ? value : [];
}

function getStoredResult() {
  try {
    const stored =
      sessionStorage.getItem("nexora_analysis_result") ||
      localStorage.getItem("nexora_analysis_result");

    if (!stored) return null;

    const parsed = JSON.parse(stored);

    if (!parsed || typeof parsed !== "object") return null;

    return parsed;
  } catch {
    sessionStorage.removeItem("nexora_analysis_result");
    localStorage.removeItem("nexora_analysis_result");
    return null;
  }
}

function getScore(result, key) {
  return (
    result.scores?.[key] ?? result.scores?.[key.replace("_score", "")] ?? 0
  );
}

function getRiskList(result) {
  return safeArray(result.risk_analysis || result.risks);
}

function getBudgetList(result) {
  return safeArray(result.budget_breakdown);
}

function getActionPlan(result) {
  return safeArray(result.seven_day_action_plan || result.action_plan);
}

function mapResultToStartupPayload(result) {
  const risks = getRiskList(result);

  return {
    name: safeText(result.startup_name, "Untitled Startup"),
    problem: safeText(result.problem || result.problem_solution?.problem),
    solution: safeText(result.solution || result.problem_solution?.solution),
    category: safeText(result.category, "Startup"),
    location: safeText(result.location, ""),
    stage: safeText(result.stage, "Idea"),
    required_investment: safeNumber(result.required_investment),
    available_budget: safeNumber(result.available_budget),
    use_of_funds: safeText(result.use_of_funds, ""),
    expected_monthly_revenue: safeText(
      result.revenue_model?.expected_monthly_revenue,
      "",
    ),
    target_customers: safeArray(result.target_customers),
    feasibility_score: safeNumber(getScore(result, "feasibility_score")),
    market_score: safeNumber(getScore(result, "market_score")),
    investment_readiness_score: safeNumber(
      getScore(result, "investment_readiness_score"),
    ),
    impact_score: safeNumber(getScore(result, "impact_score")),
    risk_level: risks.some((risk) =>
      safeText(risk.level).toLowerCase().includes("high"),
    )
      ? "high"
      : risks.some((risk) =>
            safeText(risk.level).toLowerCase().includes("medium"),
          )
        ? "medium"
        : "low",
    pitch_summary: safeText(
      result.one_line_pitch || result.one_liner || result.investor_summary,
      "",
    ),
    ai_report: result,
    is_published: false,
  };
}

function AnalysisResultPage() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const result = useMemo(() => getStoredResult(), []);

  if (!result) {
    return <Navigate to="/entrepreneur/analyzer" replace />;
  }

  const risks = getRiskList(result);
  const budgetBreakdown = getBudgetList(result);
  const actionPlan = getActionPlan(result);
  const warnings = safeArray(result.warnings);

  const scores = [
    ["Feasibility", getScore(result, "feasibility_score"), "emerald"],
    ["Market", getScore(result, "market_score"), "indigo"],
    ["Readiness", getScore(result, "investment_readiness_score"), "amber"],
    ["Impact", getScore(result, "impact_score"), "emerald"],
  ];

  const handleSave = async (publishAfterSave = false) => {
    setSaving(true);
    setError("");

    try {
      const startup = await createStartup(mapResultToStartupPayload(result));

      if (publishAfterSave) {
        await togglePublishStartup(startup.id);
      }

      sessionStorage.removeItem("nexora_analysis_result");
      localStorage.removeItem("nexora_analysis_result");
      navigate("/entrepreneur/concepts");
    } catch {
      setError(
        "Failed to save concept. Check backend server and authentication.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppLayout
      title="Analysis Result"
      description="Review the startup report before saving or publishing."
    >
      {error ? (
        <div className="mb-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">
          {error}
        </div>
      ) : null}

      <section className="relative overflow-hidden rounded-[34px] bg-[#07120D] p-6 text-white shadow-xl shadow-slate-900/10 sm:p-8 soft-shadow">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#A7F36F]/15 blur-[90px]" />

        <div className="relative z-10 grid gap-8 xl:grid-cols-[1fr_0.42fr] xl:items-center">
          <div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="success">
                {safeText(result.category, "Startup")}
              </Badge>
              <Badge variant="neutral">{safeText(result.stage, "Idea")}</Badge>
              <Badge variant="warning">AI Generated Report</Badge>
            </div>

            <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              {safeText(result.startup_name, "Untitled Startup")}
            </h1>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/58">
              {safeText(result.one_line_pitch || result.one_liner)}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button
                disabled={saving}
                onClick={() => handleSave(true)}
                className="bg-[#A7F36F] text-black hover:bg-[#8EEA5A]"
              >
                {saving ? "Publishing..." : "Post to Marketplace"}
                <ArrowRight size={17} />
              </Button>

              <Button
                variant="secondary"
                disabled={saving}
                onClick={() => handleSave(false)}
              >
                {saving ? "Saving..." : "Save as Draft"}
              </Button>

              <Link to="/entrepreneur/analyzer">
                <Button variant="secondary">Analyze Another</Button>
              </Link>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/6 p-5 backdrop-blur">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/35">
              Required Investment
            </p>
            <p className="mt-3 font-display text-4xl font-semibold text-[#A7F36F]">
              {money(result.required_investment)}
            </p>

            <div className="mt-5 rounded-2xl bg-white/6 p-4">
              <p className="text-xs text-white/40">Available budget</p>
              <p className="mt-1 text-lg font-semibold">
                {money(result.available_budget)}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {scores.map(([label, value, tone]) => (
          <ScoreCard
            key={`score-${label}`}
            label={label}
            value={safeNumber(value)}
            tone={tone}
          />
        ))}
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_0.8fr]">
        <div className="card p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-2xl bg-[#07120D] p-3 text-[#A7F36F]">
              <Lightbulb size={22} />
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold">
                Problem & Solution
              </h2>
              <p className="text-sm text-slate-500">
                Core startup logic extracted from founder input.
              </p>
            </div>
          </div>

          <div className="grid gap-4">
            <InfoBox
              label="Problem"
              value={result.problem || result.problem_solution?.problem}
            />
            <InfoBox
              label="Solution"
              value={result.solution || result.problem_solution?.solution}
            />
          </div>
        </div>

        <div className="card p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-700">
              <CircleDollarSign size={22} />
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold">
                Revenue Model
              </h2>
              <p className="text-sm text-slate-500">
                Monetization assumptions.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {[
              ["Primary", result.revenue_model?.primary],
              ["Secondary", result.revenue_model?.secondary],
              [
                "Expected monthly revenue",
                result.revenue_model?.expected_monthly_revenue,
              ],
              ["Assumption", result.revenue_model?.assumption],
            ].map(([label, value]) => (
              <InfoBox key={`revenue-${label}`} label={label} value={value} />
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
                Operational risks and mitigation.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {risks.length ? (
              risks.map((risk, index) => {
                const level = safeText(risk.level, "Medium");
                const lowerLevel = level.toLowerCase();

                return (
                  <div
                    key={`risk-${index}`}
                    className="rounded-3xl border border-slate-200 bg-slate-50 p-5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-sm font-semibold">
                        {safeText(risk.risk || risk.title || risk)}
                      </h3>
                      <Badge
                        variant={
                          lowerLevel.includes("low")
                            ? "success"
                            : lowerLevel.includes("high")
                              ? "danger"
                              : "warning"
                        }
                      >
                        {level}
                      </Badge>
                    </div>

                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {safeText(risk.mitigation)}
                    </p>
                  </div>
                );
              })
            ) : (
              <EmptyText text="No risks provided." />
            )}
          </div>
        </div>

        <div className="card p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-700">
              <BarChart3 size={22} />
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
            {budgetBreakdown.length ? (
              budgetBreakdown.map((item, index) => (
                <div
                  key={`budget-${index}`}
                  className="flex items-center justify-between gap-4 rounded-2xl bg-slate-50 p-4"
                >
                  <p className="text-sm font-semibold text-slate-700">
                    {safeText(item.item || item.title || item)}
                  </p>
                  <p className="text-sm font-bold text-emerald-700">
                    {safeText(item.cost || money(item.amount))}
                  </p>
                </div>
              ))
            ) : (
              <EmptyText text="No budget breakdown provided." />
            )}
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <div className="card p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-2xl bg-[#F0FFE3] p-3 text-emerald-700">
              <Sparkles size={22} />
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold">
                SDG Impact
              </h2>
              <p className="text-sm text-slate-500">
                Economic growth alignment.
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-[#F0FFE3] p-5">
            <p className="text-sm font-semibold text-emerald-900">
              {safeText(
                result.sdg_impact?.primary_sdg || result.sdg_impact?.sdg,
                "SDG 8: Decent Work and Economic Growth",
              )}
            </p>

            <p className="mt-3 text-sm leading-7 text-emerald-900/75">
              {safeText(
                result.sdg_impact?.impact_reason ||
                  result.sdg_impact?.description,
              )}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white p-4">
                <p className="text-xs text-slate-500">Estimated jobs</p>
                <p className="mt-1 font-display text-2xl font-semibold">
                  {safeText(
                    result.sdg_impact?.estimated_jobs_created ||
                      result.sdg_impact?.estimated_jobs,
                    "0",
                  )}
                </p>
              </div>

              <div className="rounded-2xl bg-white p-4">
                <p className="text-xs text-slate-500">Income level</p>
                <p className="mt-1 font-display text-xl font-semibold">
                  {safeText(
                    result.sdg_impact?.income_generation_level ||
                      result.sdg_impact?.income_level,
                    "Medium",
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-2xl bg-[#07120D] p-3 text-[#A7F36F]">
              <Target size={22} />
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold">
                7-Day Action Plan
              </h2>
              <p className="text-sm text-slate-500">
                Immediate founder execution plan.
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {actionPlan.length ? (
              actionPlan.map((step, index) => (
                <div
                  key={`action-${index}`}
                  className="flex gap-3 rounded-[22px] bg-slate-50 p-4"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#07120D] text-xs font-semibold text-[#A7F36F]">
                    {safeText(step.day, index + 1)}
                  </span>
                  <p className="text-sm leading-6 text-slate-600">
                    {safeText(step.task || step)}
                  </p>
                </div>
              ))
            ) : (
              <EmptyText text="No action plan provided." />
            )}
          </div>
        </div>
      </section>

      <section className="mt-6 rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm soft-shadow">
        <div className="mb-4 flex items-center gap-3">
          <div className="rounded-2xl bg-slate-950 p-3 text-[#A7F36F]">
            <MessageIcon />
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold">
              Pitch Script
            </h2>
            <p className="text-sm text-slate-500">
              Founder-ready verbal explanation.
            </p>
          </div>
        </div>

        <p className="rounded-3xl bg-slate-50 p-5 text-sm leading-7 text-slate-700">
          {safeText(result.pitch_script)}
        </p>

        {warnings.length ? (
          <div className="mt-5 rounded-3xl border border-amber-200 bg-amber-50 p-5">
            <h3 className="text-sm font-semibold text-amber-900">Warnings</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-amber-800">
              {warnings.map((warning, index) => (
                <li key={`warning-${index}`}>{safeText(warning)}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>
    </AppLayout>
  );
}

function InfoBox({ label, value }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </p>
      <p className="mt-2 text-sm leading-7 text-slate-700">{safeText(value)}</p>
    </div>
  );
}

function EmptyText({ text }) {
  return (
    <p className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">{text}</p>
  );
}

function MessageIcon() {
  return <Sparkles size={22} />;
}

export default AnalysisResultPage;
