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
import { motion } from "framer-motion";

import AppLayout from "../components/common/AppLayout";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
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

function SectionBlock({ icon: Icon, title, description, children }) {
  return (
    <Reveal>
      <section className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#A7F36F] text-black">
            <Icon size={21} />
          </div>

          <div>
            <h2 className="font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
              {title}
            </h2>
            {description && (
              <p className="text-sm text-[var(--text-secondary)]">
                {description}
              </p>
            )}
          </div>
        </div>

        {children}
      </section>
    </Reveal>
  );
}

function ProgressScore({ label, value }) {
  const score = safeNumber(value);

  return (
    <div className="rounded-[1.5rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-black text-[var(--text-primary)]">{label}</p>
        <p className="font-display text-2xl font-black tracking-[-0.05em] text-[#A7F36F]">
          {score}
        </p>
      </div>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-500/10">
        <div
          className="h-full rounded-full bg-[#A7F36F]"
          style={{ width: `${Math.min(score, 100)}%` }}
        />
      </div>
    </div>
  );
}

function InfoBox({ label, value }) {
  return (
    <div className="rounded-[1.5rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-5">
      <p className="text-xs font-black uppercase tracking-wide text-[var(--text-secondary)]">
        {label}
      </p>

      <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">
        {safeText(value)}
      </p>
    </div>
  );
}

function EmptyText({ text }) {
  return (
    <p className="rounded-2xl border border-[var(--border-soft)] bg-[var(--panel-soft)] p-4 text-sm text-[var(--text-secondary)]">
      {text}
    </p>
  );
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
    ["Feasibility", getScore(result, "feasibility_score")],
    ["Market", getScore(result, "market_score")],
    ["Readiness", getScore(result, "investment_readiness_score")],
    ["Impact", getScore(result, "impact_score")],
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
      description="Review the founder-side startup report before saving or publishing."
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
        <div className="pointer-events-none absolute right-[-8rem] top-[-8rem] h-80 w-80 rounded-full bg-[#A7F36F]/20 blur-[120px]" />

        <div className="relative grid gap-8 xl:grid-cols-[1fr_0.38fr] xl:items-center">
          <div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="success">
                {safeText(result.category, "Startup")}
              </Badge>
              <Badge variant="neutral">{safeText(result.stage, "Idea")}</Badge>
              <Badge variant="warning">Founder Report</Badge>
            </div>

            <h1 className="mt-5 max-w-4xl font-display text-4xl font-black leading-tight tracking-[-0.06em] text-[var(--text-primary)] sm:text-5xl">
              {safeText(result.startup_name, "Untitled Startup")}
            </h1>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--text-secondary)]">
              {safeText(result.one_line_pitch || result.one_liner)}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button
                disabled={saving}
                onClick={() => handleSave(true)}
                className="bg-[#A7F36F] text-black hover:bg-white"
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

          <div className="rounded-[2rem] border border-[var(--border-soft)] bg-[#A7F36F] p-6 text-black">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-black/50">
              Required Investment
            </p>

            <p className="mt-3 font-display text-5xl font-black tracking-[-0.08em]">
              {money(result.required_investment)}
            </p>

            <div className="mt-5 rounded-[1.5rem] bg-black/10 p-4">
              <p className="text-xs font-bold text-black/50">
                Available budget
              </p>
              <p className="mt-1 text-lg font-black">
                {money(result.available_budget)}
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      <div className="mt-6 space-y-6">
        <SectionBlock
          icon={BarChart3}
          title="Startup Scores"
          description="Core validation metrics from the AI report."
        >
          <div className="grid gap-4 md:grid-cols-2">
            {scores.map(([label, value]) => (
              <ProgressScore key={label} label={label} value={value} />
            ))}
          </div>
        </SectionBlock>

        <SectionBlock
          icon={Lightbulb}
          title="Problem"
          description="The core market pain or user need."
        >
          <InfoBox
            label="Problem Statement"
            value={result.problem || result.problem_solution?.problem}
          />
        </SectionBlock>

        <SectionBlock
          icon={Sparkles}
          title="Solution"
          description="Founder-side solution details. Investor teaser pages do not fully expose this."
        >
          <InfoBox
            label="Solution Model"
            value={result.solution || result.problem_solution?.solution}
          />
        </SectionBlock>

        <SectionBlock
          icon={CircleDollarSign}
          title="Revenue Model"
          description="Monetization assumptions for founder review."
        >
          <div className="grid gap-3 md:grid-cols-2">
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
        </SectionBlock>

        <SectionBlock
          icon={ShieldAlert}
          title="Risk Analysis"
          description="Risks and mitigations to strengthen the concept before publishing."
        >
          <div className="space-y-4">
            {risks.length ? (
              risks.map((risk, index) => {
                const level = safeText(risk.level, "Medium");
                const lowerLevel = level.toLowerCase();

                return (
                  <div
                    key={`risk-${index}`}
                    className="rounded-[1.5rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-sm font-black text-[var(--text-primary)]">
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

                    <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">
                      {safeText(risk.mitigation)}
                    </p>
                  </div>
                );
              })
            ) : (
              <EmptyText text="No risks provided." />
            )}
          </div>
        </SectionBlock>

        <SectionBlock
          icon={BarChart3}
          title="Budget Breakdown"
          description="Suggested first-use allocation for founder planning."
        >
          <div className="space-y-3">
            {budgetBreakdown.length ? (
              budgetBreakdown.map((item, index) => (
                <div
                  key={`budget-${index}`}
                  className="flex items-center justify-between gap-4 rounded-[1.25rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-4"
                >
                  <p className="text-sm font-black text-[var(--text-primary)]">
                    {safeText(item.item || item.title || item)}
                  </p>

                  <p className="text-sm font-black text-emerald-500">
                    {safeText(item.cost || money(item.amount))}
                  </p>
                </div>
              ))
            ) : (
              <EmptyText text="No budget breakdown provided." />
            )}
          </div>
        </SectionBlock>

        <SectionBlock
          icon={Sparkles}
          title="SDG Impact"
          description="Economic-growth and impact alignment."
        >
          <div className="rounded-[1.75rem] bg-[#A7F36F]/12 p-5">
            <p className="text-sm font-black text-[var(--text-primary)]">
              {safeText(
                result.sdg_impact?.primary_sdg || result.sdg_impact?.sdg,
                "SDG 8: Decent Work and Economic Growth",
              )}
            </p>

            <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
              {safeText(
                result.sdg_impact?.impact_reason ||
                  result.sdg_impact?.description,
              )}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-[var(--border-soft)] bg-[var(--panel)] p-4">
                <p className="text-xs text-[var(--text-secondary)]">
                  Estimated jobs
                </p>

                <p className="mt-1 font-display text-2xl font-black text-[var(--text-primary)]">
                  {safeText(
                    result.sdg_impact?.estimated_jobs_created ||
                      result.sdg_impact?.estimated_jobs,
                    "0",
                  )}
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--border-soft)] bg-[var(--panel)] p-4">
                <p className="text-xs text-[var(--text-secondary)]">
                  Income level
                </p>

                <p className="mt-1 font-display text-xl font-black text-[var(--text-primary)]">
                  {safeText(
                    result.sdg_impact?.income_generation_level ||
                      result.sdg_impact?.income_level,
                    "Medium",
                  )}
                </p>
              </div>
            </div>
          </div>
        </SectionBlock>

        <SectionBlock
          icon={Target}
          title="7-Day Action Plan"
          description="Immediate execution tasks before pitching."
        >
          <div className="space-y-3">
            {actionPlan.length ? (
              actionPlan.map((step, index) => (
                <div
                  key={`action-${index}`}
                  className="flex gap-3 rounded-[1.4rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-4"
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#A7F36F] text-xs font-black text-black">
                    {safeText(step.day, index + 1)}
                  </span>

                  <p className="text-sm leading-6 text-[var(--text-secondary)]">
                    {safeText(step.task || step)}
                  </p>
                </div>
              ))
            ) : (
              <EmptyText text="No action plan provided." />
            )}
          </div>
        </SectionBlock>

        <SectionBlock
          icon={Sparkles}
          title="Pitch Script"
          description="Founder-ready verbal explanation."
        >
          <p className="rounded-[1.5rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-5 text-sm leading-7 text-[var(--text-secondary)]">
            {safeText(result.pitch_script)}
          </p>

          {warnings.length ? (
            <div className="mt-5 rounded-[1.5rem] border border-amber-500/20 bg-amber-500/10 p-5">
              <h3 className="text-sm font-black text-amber-500">Warnings</h3>

              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-[var(--text-secondary)]">
                {warnings.map((warning, index) => (
                  <li key={`warning-${index}`}>{safeText(warning)}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </SectionBlock>
      </div>
    </AppLayout>
  );
}

export default AnalysisResultPage;
