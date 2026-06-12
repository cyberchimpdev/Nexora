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
import { motion } from "framer-motion";

import AppLayout from "../components/common/AppLayout";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import { getStartup, togglePublishStartup } from "../services/startupService";

function riskVariant(risk) {
  if (risk === "low") return "success";
  if (risk === "high") return "danger";
  return "warning";
}

function formatMoney(value) {
  return `NPR ${Number(value || 0).toLocaleString()}`;
}

function safeText(value, fallback = "Not provided") {
  if (!value) return fallback;
  if (typeof value === "string") return value;
  if (typeof value === "number") return String(value);
  if (Array.isArray(value)) return value.join(", ");
  return fallback;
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

function ProgressScore({ label, value }) {
  const score = Number(value || 0);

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

function EmptyText({ text }) {
  return (
    <p className="rounded-2xl border border-[var(--border-soft)] bg-[var(--panel-soft)] p-4 text-sm text-[var(--text-secondary)]">
      {text}
    </p>
  );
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
        <div className="h-96 animate-pulse rounded-[2.5rem] border border-[var(--border-soft)] bg-[var(--panel)]" />
      </AppLayout>
    );
  }

  const report = concept.ai_report || {};
  const risks = Array.isArray(report.risk_analysis) ? report.risk_analysis : [];
  const budgetBreakdown = Array.isArray(report.budget_breakdown)
    ? report.budget_breakdown
    : [];
  const actionPlan = Array.isArray(report.seven_day_action_plan)
    ? report.seven_day_action_plan
    : [];

  return (
    <AppLayout
      title={concept.name}
      description="Review your full startup concept and founder-side report."
    >
      <Link
        to="/entrepreneur/concepts"
        className="mb-6 inline-flex items-center gap-2 text-sm font-black text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
      >
        <ArrowLeft size={16} />
        Back to concepts
      </Link>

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
              <Badge variant="info">{concept.category || "Startup"}</Badge>
              <Badge variant={riskVariant(concept.risk_level)}>
                {(concept.risk_level || "medium").toUpperCase()} Risk
              </Badge>
              <Badge variant={concept.is_published ? "success" : "neutral"}>
                {concept.is_published ? "Published" : "Draft"}
              </Badge>
              <Badge variant="neutral">{concept.stage || "Idea"}</Badge>
            </div>

            <h1 className="mt-5 max-w-4xl font-display text-4xl font-black leading-tight tracking-[-0.06em] text-[var(--text-primary)] sm:text-5xl">
              {concept.name}
            </h1>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--text-secondary)]">
              {concept.pitch_summary ||
                concept.problem ||
                "No summary provided."}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button
                disabled={saving}
                onClick={handleTogglePublish}
                className="bg-[#A7F36F] text-black hover:bg-white"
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

          <div className="rounded-[2rem] border border-[var(--border-soft)] bg-[#A7F36F] p-6 text-black">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-black/50">
              Required Funding
            </p>

            <p className="mt-3 font-display text-5xl font-black tracking-[-0.08em]">
              {formatMoney(concept.required_investment)}
            </p>

            <div className="mt-5 rounded-[1.5rem] bg-black/10 p-4">
              <p className="text-xs font-bold text-black/50">
                Available budget
              </p>
              <p className="mt-1 text-lg font-black">
                {formatMoney(concept.available_budget)}
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      <div className="mt-6 space-y-6">
        <SectionBlock
          icon={BarChart3}
          title="Startup Scores"
          description="Founder-side validation metrics."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <ProgressScore
              label="Feasibility"
              value={concept.feasibility_score}
            />
            <ProgressScore label="Market" value={concept.market_score} />
            <ProgressScore
              label="Readiness"
              value={concept.investment_readiness_score}
            />
            <ProgressScore label="Impact" value={concept.impact_score} />
          </div>
        </SectionBlock>

        <SectionBlock
          icon={Sparkles}
          title="Investor Teaser"
          description="This is the short public-facing idea summary."
        >
          <InfoBox
            label="Public Summary"
            value={concept.pitch_summary || concept.problem}
          />
        </SectionBlock>

        <SectionBlock
          icon={Sparkles}
          title="Problem"
          description="The core pain point behind the startup."
        >
          <InfoBox label="Problem Statement" value={concept.problem} />
        </SectionBlock>

        <SectionBlock
          icon={Target}
          title="Solution"
          description="Founder-side full solution. This should not be fully leaked on investor teaser views."
        >
          <InfoBox label="Solution Model" value={concept.solution} />
        </SectionBlock>

        <SectionBlock
          icon={CircleDollarSign}
          title="Use of Funds"
          description="How requested capital supports execution."
        >
          <div className="space-y-4">
            <InfoBox
              label="Use of Funds"
              value={
                concept.use_of_funds || "No use-of-funds description provided."
              }
            />

            <div className="grid gap-3 md:grid-cols-2">
              <InfoBox label="Location" value={concept.location} />
              <InfoBox label="Stage" value={concept.stage} />
            </div>
          </div>
        </SectionBlock>

        {report && Object.keys(report).length > 0 && (
          <>
            <SectionBlock
              icon={Sparkles}
              title="Investor Summary"
              description="Concise explanation generated for founder preparation."
            >
              <div className="space-y-4">
                <InfoBox
                  label="Investor Summary"
                  value={report.investor_summary || concept.pitch_summary}
                />
                <InfoBox
                  label="One-line Pitch"
                  value={report.one_line_pitch || concept.pitch_summary}
                />
              </div>
            </SectionBlock>

            <SectionBlock
              icon={BarChart3}
              title="Revenue Model"
              description="Monetization assumptions from analysis."
            >
              <div className="grid gap-3 md:grid-cols-2">
                <InfoBox
                  label="Primary"
                  value={report.revenue_model?.primary}
                />
                <InfoBox
                  label="Secondary"
                  value={report.revenue_model?.secondary}
                />
                <InfoBox
                  label="Expected Monthly Revenue"
                  value={report.revenue_model?.expected_monthly_revenue}
                />
                <InfoBox
                  label="Assumption"
                  value={report.revenue_model?.assumption}
                />
              </div>
            </SectionBlock>

            <SectionBlock
              icon={ShieldAlert}
              title="Risk Analysis"
              description="Risk items and mitigation steps."
            >
              <div className="space-y-4">
                {risks.length ? (
                  risks.map((risk, index) => (
                    <div
                      key={`${risk.risk || index}-${risk.level || "risk"}`}
                      className="rounded-[1.5rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-5"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-sm font-black text-[var(--text-primary)]">
                          {safeText(risk.risk)}
                        </h3>

                        <Badge
                          variant={
                            risk.level?.toLowerCase() === "low"
                              ? "success"
                              : risk.level?.toLowerCase() === "high"
                                ? "danger"
                                : "warning"
                          }
                        >
                          {safeText(risk.level, "Medium")}
                        </Badge>
                      </div>

                      <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">
                        {safeText(risk.mitigation)}
                      </p>
                    </div>
                  ))
                ) : (
                  <EmptyText text="No risk analysis provided." />
                )}
              </div>
            </SectionBlock>

            <SectionBlock
              icon={BarChart3}
              title="Budget Breakdown"
              description="Suggested first-use allocation."
            >
              <div className="space-y-3">
                {budgetBreakdown.length ? (
                  budgetBreakdown.map((item, index) => (
                    <div
                      key={`${item.item || index}-${item.cost || "cost"}`}
                      className="flex items-center justify-between gap-4 rounded-[1.25rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-4"
                    >
                      <p className="text-sm font-black text-[var(--text-primary)]">
                        {safeText(item.item)}
                      </p>
                      <p className="text-sm font-black text-emerald-500">
                        {safeText(item.cost)}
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
              description="Local entrepreneurship contribution."
            >
              <div className="rounded-[1.75rem] bg-[#A7F36F]/12 p-5">
                <p className="text-sm font-black text-[var(--text-primary)]">
                  {safeText(report.sdg_impact?.primary_sdg)}
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                  {safeText(report.sdg_impact?.impact_reason)}
                </p>
              </div>
            </SectionBlock>

            <SectionBlock
              icon={Target}
              title="7-Day Action Plan"
              description="Immediate execution checklist."
            >
              <div className="space-y-3">
                {actionPlan.length ? (
                  actionPlan.map((step, index) => (
                    <div
                      key={`action-${index}`}
                      className="flex gap-3 rounded-[1.4rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-4"
                    >
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#A7F36F] text-xs font-black text-black">
                        {index + 1}
                      </span>

                      <p className="text-sm leading-6 text-[var(--text-secondary)]">
                        {safeText(step)}
                      </p>
                    </div>
                  ))
                ) : (
                  <EmptyText text="No action plan provided." />
                )}
              </div>
            </SectionBlock>
          </>
        )}
      </div>
    </AppLayout>
  );
}

export default ConceptDetailPage;
