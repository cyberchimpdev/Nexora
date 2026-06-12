import { useEffect, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Lightbulb,
  Loader2,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import AppLayout from "../components/common/AppLayout";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Select from "../components/common/Select";
import Textarea from "../components/common/Textarea";
import LoadingPipeline from "../components/common/LoadingPipeline";
import { analyzeConcept, getDemoScenario } from "../services/aiService";

const categories = [
  "Education",
  "Health",
  "Retail",
  "Logistics",
  "Technology",
  "Green Business",
  "Tourism",
  "Finance",
  "Agriculture / Food",
  "Manufacturing",
  "Local Services",
  "Creative Economy",
  "Construction",
  "Clean Energy",
  "Mobility",
  "Sports",
  "Media",
  "Beauty",
  "Real Estate Services",
  "Other",
];

const initialForm = {
  problem: "",
  solution: "",
  location: "",
  available_budget: "",
  required_investment: "",
  skills: "",
  target_customers: "",
  category: "Education",
  stage: "Idea",
};

function normalizeBudget(value, fallback) {
  const numeric = Number(value);
  return Number.isFinite(numeric) && numeric > 0 ? numeric : fallback;
}

function getApiError(err, fallback) {
  const detail =
    err?.response?.data?.detail ||
    err?.response?.data?.error ||
    err?.message ||
    fallback;

  if (
    detail.includes("429") ||
    detail.includes("RESOURCE_EXHAUSTED") ||
    detail.toLowerCase().includes("quota")
  ) {
    return "Gemini quota exhausted. Wait for quota reset, use another Gemini API key, or enable billing.";
  }

  return detail;
}

function AnalyzerPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (!analyzing) return undefined;

    const intervalId = setInterval(() => {
      setActiveStep((currentStep) => Math.min(currentStep + 1, 4));
    }, 650);

    return () => clearInterval(intervalId);
  }, [analyzing]);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setError("");
  };

  const validate = () => {
    if (form.problem.trim().length < 20) {
      return "Problem must be at least 20 characters.";
    }

    if (form.solution.trim().length < 20) {
      return "Solution must be at least 20 characters.";
    }

    if (!form.location.trim()) return "Location is required.";
    if (!form.category.trim()) return "Category is required.";
    if (!form.skills.trim()) return "Founder skills are required.";
    if (!form.target_customers.trim()) return "Target customers are required.";

    if (Number(form.available_budget) <= 0) {
      return "Available budget must be greater than 0.";
    }

    if (Number(form.required_investment) <= 0) {
      return "Required investment must be greater than 0.";
    }

    if (Number(form.required_investment) <= Number(form.available_budget)) {
      return "Required investment should be greater than available budget.";
    }

    return "";
  };

  const fillDemoScenario = async () => {
    if (demoLoading || analyzing) return;

    setDemoLoading(true);
    setError("");

    try {
      const data = await getDemoScenario();

      const availableBudget = normalizeBudget(data.available_budget, 25000);

      const rawRequiredInvestment = normalizeBudget(
        data.required_investment,
        Math.max(availableBudget * 5, 100000),
      );

      const requiredInvestment =
        rawRequiredInvestment <= availableBudget
          ? Math.max(availableBudget * 5, availableBudget + 50000)
          : rawRequiredInvestment;

      setForm({
        problem: data.problem || "",
        solution: data.solution || "",
        location: data.location || "Kathmandu, Nepal",
        category: categories.includes(data.category)
          ? data.category
          : data.category || "Education",
        available_budget: String(availableBudget),
        required_investment: String(requiredInvestment),
        skills:
          data.skills ||
          "Sales, marketing, local networking, customer research",
        target_customers: Array.isArray(data.target_customers)
          ? data.target_customers.join(", ")
          : data.target_customers || "Local customers, SMEs, households",
        stage: data.stage || "Idea",
      });
    } catch (err) {
      setError(
        getApiError(err, "Failed to generate random Gemini demo scenario."),
      );
    } finally {
      setTimeout(() => setDemoLoading(false), 700);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationError = validate();

    if (validationError) {
      setError(validationError);
      return;
    }

    setAnalyzing(true);
    setActiveStep(0);
    setError("");

    const payload = {
      ...form,
      available_budget: Number(form.available_budget),
      required_investment: Number(form.required_investment),
    };

    try {
      const result = await analyzeConcept(payload);

      sessionStorage.setItem("nexora_analysis_result", JSON.stringify(result));
      window.scrollTo(0, 0);
      navigate("/entrepreneur/analyzer/result");
    } catch (err) {
      setError(getApiError(err, "Failed to analyze concept."));
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <AppLayout
      title="Business Concept Analyzer"
      description="Validate a startup idea and generate an investor-ready report."
    >
      <section className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-soft)] bg-[var(--panel-soft)] px-4 py-2 text-xs font-black text-[var(--text-secondary)]">
              <Sparkles size={14} className="text-emerald-500" />
              Founder Intelligence Engine
            </div>

            <h1 className="mt-4 font-display text-3xl font-black leading-tight tracking-[-0.06em] text-[var(--text-primary)] sm:text-4xl">
              Analyze startup concept
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--text-secondary)]">
              Fill the form, generate a demo, or analyze your own idea for
              feasibility, funding, risk, and investor readiness.
            </p>
          </div>

          <Button
            type="button"
            variant="secondary"
            disabled={demoLoading || analyzing}
            onClick={fillDemoScenario}
            className="w-full sm:w-fit"
          >
            {demoLoading ? (
              <>
                <Loader2 size={17} className="animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles size={17} />
                Fill Demo
              </>
            )}
          </Button>
        </div>
      </section>

      <div className="mt-6 grid min-h-0 gap-6 xl:grid-cols-[1fr_340px]">
        <form
          onSubmit={handleSubmit}
          className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-5 shadow-sm sm:p-6"
        >
          <div className="mb-5 flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#A7F36F] text-black">
              <Lightbulb size={21} />
            </div>

            <div>
              <h2 className="font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
                Founder Input
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                Keep it clear. The report quality depends on input quality.
              </p>
            </div>
          </div>

          {error && (
            <div className="mb-5 rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm font-bold text-rose-500">
              {error}
            </div>
          )}

          <div className="grid gap-4">
            <div className="grid gap-4 lg:grid-cols-2">
              <Textarea
                label="Problem"
                value={form.problem}
                onChange={(event) => updateField("problem", event.target.value)}
                placeholder="What painful problem are you solving?"
                required
                className="min-h-[8rem]"
              />

              <Textarea
                label="Solution"
                value={form.solution}
                onChange={(event) =>
                  updateField("solution", event.target.value)
                }
                placeholder="How will your startup solve it?"
                required
                className="min-h-[8rem]"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <Input
                label="Location"
                value={form.location}
                onChange={(event) =>
                  updateField("location", event.target.value)
                }
                placeholder="Kathmandu, Nepal"
                required
              />

              <Select
                label="Category"
                value={form.category}
                onChange={(event) =>
                  updateField("category", event.target.value)
                }
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </Select>

              <Select
                label="Stage"
                value={form.stage}
                onChange={(event) => updateField("stage", event.target.value)}
              >
                <option value="Idea">Idea</option>
                <option value="Prototype">Prototype</option>
                <option value="Early Revenue">Early Revenue</option>
                <option value="Growth">Growth</option>
              </Select>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Input
                label="Available Budget"
                type="number"
                min="1"
                value={form.available_budget}
                onChange={(event) =>
                  updateField("available_budget", event.target.value)
                }
                placeholder="25000"
                required
              />

              <Input
                label="Required Investment"
                type="number"
                min="1"
                value={form.required_investment}
                onChange={(event) =>
                  updateField("required_investment", event.target.value)
                }
                placeholder="150000"
                required
              />
            </div>

            <div className="grid gap-4 lg:grid-cols-[1fr_0.8fr]">
              <Textarea
                label="Founder Skills"
                value={form.skills}
                onChange={(event) => updateField("skills", event.target.value)}
                placeholder="Sales, marketing, coding, finance..."
                required
                className="min-h-[6.5rem]"
              />

              <Input
                label="Target Customers"
                value={form.target_customers}
                onChange={(event) =>
                  updateField("target_customers", event.target.value)
                }
                placeholder="Students, SMEs, households..."
                required
              />
            </div>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <Button
                type="submit"
                disabled={analyzing || demoLoading}
                className="w-full bg-[#A7F36F] text-black hover:bg-white sm:w-fit"
              >
                {analyzing ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    Analyze Concept
                    <ArrowRight size={17} />
                  </>
                )}
              </Button>

              <Button
                type="button"
                variant="secondary"
                disabled={demoLoading || analyzing}
                onClick={fillDemoScenario}
                className="w-full sm:w-fit"
              >
                {demoLoading ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles size={17} />
                    Random Demo
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>

        <aside className="xl:sticky xl:top-6 xl:h-[calc(100vh-3rem)] xl:overflow-y-auto xl:pr-1 scrollbar-clean">
          {analyzing ? (
            <LoadingPipeline activeStep={activeStep} />
          ) : (
            <div className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-5 shadow-sm">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#A7F36F] text-black">
                <Sparkles size={21} />
              </div>

              <h2 className="mt-5 font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
                What Nexora checks
              </h2>

              <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                The analyzer generates a structured validation report for your
                startup concept.
              </p>

              <div className="mt-5 space-y-2">
                {[
                  ["Problem clarity", Target],
                  ["Budget feasibility", BarChart3],
                  ["Revenue potential", TrendingUp],
                  ["Operational risk", CheckCircle2],
                  ["Investor readiness", Sparkles],
                ].map(([item, Icon]) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-[var(--border-soft)] bg-[var(--panel-soft)] px-4 py-3 text-sm font-black text-[var(--text-primary)]"
                  >
                    <Icon size={17} className="text-emerald-500" />
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-[1.5rem] border border-[var(--border-soft)] bg-[#A7F36F]/12 p-4">
                <p className="text-sm font-bold leading-6 text-[var(--text-secondary)]">
                  Founder-side reports can include full solution, budget
                  breakdown, risk mitigation, and action plan. Investor-facing
                  views only reveal teaser details.
                </p>
              </div>
            </div>
          )}
        </aside>
      </div>
    </AppLayout>
  );
}

export default AnalyzerPage;
