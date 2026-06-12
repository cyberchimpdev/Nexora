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
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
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
      console.error(err);
      setError(
        getApiError(err, "Failed to generate random Gemini demo scenario."),
      );
    } finally {
      setTimeout(() => {
        setDemoLoading(false);
      }, 1200);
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
      console.error(err);
      setError(getApiError(err, "Failed to analyze concept."));
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <AppLayout
      title="Business Concept Analyzer"
      description="Generate random demo ideas or analyze any founder-submitted idea."
    >
      <section className="relative overflow-hidden rounded-[34px] bg-[#07120D] p-6 text-white shadow-xl shadow-slate-900/10 sm:p-8 soft-shadow">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#A7F36F]/15 blur-[90px]" />

        <div className="relative z-10 grid gap-6 lg:grid-cols-[1fr_0.42fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#A7F36F]/20 bg-[#A7F36F]/10 px-4 py-2 text-sm font-semibold text-[#D6FFB8]">
              <Sparkles size={16} />
              Founder Intelligence Engine
            </div>

            <h2 className="mt-5 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Analyze any idea, any category, any location.
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/55">
              Every demo click generates a fresh Gemini startup scenario. Every
              analyze click creates a new investor-ready report from the current
              fields.
            </p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/6 p-5 backdrop-blur">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/35">
              Output
            </p>

            <div className="mt-5 grid gap-3">
              {[
                "Investor summary",
                "Budget breakdown",
                "Risk mitigation",
                "7-day action plan",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-sm text-white/70"
                >
                  <CheckCircle2 size={16} className="text-[#A7F36F]" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_0.72fr]">
        <form onSubmit={handleSubmit} className="soft-card p-6 sm:p-7">
          <div className="mb-6 flex items-start gap-4 rounded-[26px] bg-[#F0FFE3] p-4">
            <div className="rounded-2xl bg-[#07120D] p-3 text-[#A7F36F]">
              <Lightbulb size={22} />
            </div>

            <div>
              <h2 className="font-display text-2xl font-semibold">
                Founder Input
              </h2>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Fill manually or generate a random Gemini scenario.
              </p>
            </div>
          </div>

          {error ? (
            <div className="mb-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">
              {error}
            </div>
          ) : null}

          <div className="grid gap-5">
            <Textarea
              label="Problem"
              value={form.problem}
              onChange={(event) => updateField("problem", event.target.value)}
              placeholder="Example: Students in rural areas cannot access affordable exam preparation."
              required
            />

            <Textarea
              label="Solution"
              value={form.solution}
              onChange={(event) => updateField("solution", event.target.value)}
              placeholder="Example: A low-cost hybrid learning network with local mentors and digital resources."
              required
            />

            <div className="grid gap-5 md:grid-cols-2">
              <Input
                label="Location"
                value={form.location}
                onChange={(event) =>
                  updateField("location", event.target.value)
                }
                placeholder="Example: Kathmandu, Nepal"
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
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <Input
                label="Available Budget"
                type="number"
                min="1"
                value={form.available_budget}
                onChange={(event) =>
                  updateField("available_budget", event.target.value)
                }
                placeholder="Example: 25000"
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
                placeholder="Example: 150000"
                required
              />
            </div>

            <Textarea
              label="Founder Skills"
              value={form.skills}
              onChange={(event) => updateField("skills", event.target.value)}
              placeholder="Example: Sales, marketing, teaching, coding, finance"
              required
            />

            <Input
              label="Target Customers"
              value={form.target_customers}
              onChange={(event) =>
                updateField("target_customers", event.target.value)
              }
              placeholder="Example: Students, SMEs, households, clinics"
              required
            />

            <Select
              label="Startup Stage"
              value={form.stage}
              onChange={(event) => updateField("stage", event.target.value)}
            >
              <option value="Idea">Idea</option>
              <option value="Prototype">Prototype</option>
              <option value="Early Revenue">Early Revenue</option>
              <option value="Growth">Growth</option>
            </Select>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                type="submit"
                disabled={analyzing || demoLoading}
                className="w-full bg-[#07120D] hover:bg-black sm:w-fit"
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

        <aside className="space-y-6">
          {analyzing ? (
            <LoadingPipeline activeStep={activeStep} />
          ) : (
            <div className="relative overflow-hidden rounded-[30px] bg-[#07120D] p-6 text-white shadow-xl shadow-slate-900/10 soft-shadow">
              <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#A7F36F]/15 blur-[60px]" />

              <div className="relative z-10">
                <Sparkles size={24} className="text-[#A7F36F]" />

                <h2 className="mt-5 font-display text-2xl font-semibold">
                  Random Gemini demo
                </h2>

                <p className="mt-3 text-sm leading-7 text-white/55">
                  Click to generate a new random startup from any category and
                  any location.
                </p>

                <button
                  type="button"
                  onClick={fillDemoScenario}
                  disabled={demoLoading || analyzing}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#A7F36F] px-5 py-2.5 text-sm font-semibold text-black transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {demoLoading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles size={16} />
                      Fill random demo
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          <div className="soft-card p-6">
            <h3 className="font-display text-2xl font-semibold">
              Evaluation Matrix
            </h3>

            <div className="mt-5 space-y-3">
              {[
                ["Problem clarity", Target],
                ["Budget feasibility", BarChart3],
                ["Revenue potential", TrendingUp],
                ["Operational risk", CheckCircle2],
                ["SDG 8 impact", Sparkles],
              ].map(([item, Icon]) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700"
                >
                  <Icon size={17} className="text-emerald-700" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </AppLayout>
  );
}

export default AnalyzerPage;
