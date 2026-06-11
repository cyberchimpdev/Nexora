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

const initialForm = {
  problem: "",
  solution: "",
  location: "Nepal, semi-urban",
  available_budget: "10000",
  required_investment: "80000",
  skills: "Social media, basic logistics, local networking",
  target_customers: "Households, restaurants, hostels",
  category: "Agriculture / Food",
  stage: "Idea",
};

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

    if (!form.location.trim()) {
      return "Location is required.";
    }

    if (!form.skills.trim()) {
      return "Founder skills are required.";
    }

    if (!form.target_customers.trim()) {
      return "Target customers are required.";
    }

    if (Number(form.available_budget) < 0) {
      return "Available budget cannot be negative.";
    }

    if (Number(form.required_investment) <= 0) {
      return "Required investment must be greater than 0.";
    }

    if (Number(form.required_investment) <= Number(form.available_budget)) {
      return "Required investment should be greater than available budget.";
    }

    return "";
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
      navigate("/entrepreneur/analyzer/result");
    } catch (err) {
      console.error(err);
      setError(
        "Failed to analyze concept. Check backend, auth token, and Gemini API.",
      );
    } finally {
      setAnalyzing(false);
    }
  };

  const fillDemoScenario = async () => {
    setDemoLoading(true);
    setError("");

    try {
      const data = await getDemoScenario();

      setForm((current) => ({
        ...current,
        problem: data.problem || "",
        solution: data.solution || "",
        location: data.location || "Nepal, semi-urban",
        category: data.category || "Agriculture / Food",
        available_budget: String(data.available_budget || 10000),
        required_investment: String(data.required_investment || 80000),
        skills:
          data.skills ||
          "Social media, basic logistics, sales, local networking",
        target_customers: Array.isArray(data.target_customers)
          ? data.target_customers.join(", ")
          : data.target_customers ||
            "Households, small businesses, local buyers",
        stage: data.stage || "Idea",
      }));
    } catch (err) {
      console.error(err);
      setError("Failed to generate Gemini demo scenario.");
    } finally {
      setDemoLoading(false);
    }
  };

  return (
    <AppLayout
      title="Business Concept Analyzer"
      description="Convert a raw business idea into an investor-readable startup report."
    >
      <section className="relative overflow-hidden rounded-[34px] bg-[#07120D] p-6 text-white shadow-xl shadow-slate-900/10 sm:p-8">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#A7F36F]/15 blur-[90px]" />

        <div className="relative z-10 grid gap-6 lg:grid-cols-[1fr_0.42fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#A7F36F]/20 bg-[#A7F36F]/10 px-4 py-2 text-sm font-semibold text-[#D6FFB8]">
              <Sparkles size={16} />
              Founder Intelligence Engine
            </div>

            <h2 className="mt-5 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Turn rough ideas into structured startup evidence.
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/55">
              Nexora evaluates problem clarity, budget feasibility, operational
              risk, market strength, SDG impact, and investment readiness.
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
                Add enough detail so Nexora can prepare a useful investor
                report.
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
              placeholder="Example: Small farmers in my area waste vegetables because they cannot sell them quickly."
              required
            />

            <Textarea
              label="Solution"
              value={form.solution}
              onChange={(event) => updateField("solution", event.target.value)}
              placeholder="Example: Build a local vegetable rescue and delivery network."
              required
            />

            <div className="grid gap-5 md:grid-cols-2">
              <Input
                label="Location"
                value={form.location}
                onChange={(event) =>
                  updateField("location", event.target.value)
                }
                required
              />

              <Select
                label="Category"
                value={form.category}
                onChange={(event) =>
                  updateField("category", event.target.value)
                }
              >
                <option>Agriculture / Food</option>
                <option>Education</option>
                <option>Health</option>
                <option>Retail</option>
                <option>Logistics</option>
                <option>Technology</option>
                <option>Green Business</option>
                <option>Tourism</option>
                <option>Finance</option>
                <option>Other</option>
              </Select>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <Input
                label="Available Budget"
                type="number"
                min="0"
                value={form.available_budget}
                onChange={(event) =>
                  updateField("available_budget", event.target.value)
                }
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
                required
              />
            </div>

            <Textarea
              label="Founder Skills"
              value={form.skills}
              onChange={(event) => updateField("skills", event.target.value)}
              placeholder="Example: Social media, logistics, sales, networking"
              required
            />

            <Input
              label="Target Customers"
              value={form.target_customers}
              onChange={(event) =>
                updateField("target_customers", event.target.value)
              }
              placeholder="Households, restaurants, hostels"
              required
            />

            <Select
              label="Startup Stage"
              value={form.stage}
              onChange={(event) => updateField("stage", event.target.value)}
            >
              <option>Idea</option>
              <option>Prototype</option>
              <option>Early Revenue</option>
              <option>Growth</option>
            </Select>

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
          </div>
        </form>

        <aside className="space-y-6">
          {analyzing ? (
            <LoadingPipeline activeStep={activeStep} />
          ) : (
            <div className="relative overflow-hidden rounded-[30px] bg-[#07120D] p-6 text-white shadow-xl shadow-slate-900/10">
              <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#A7F36F]/15 blur-[60px]" />

              <div className="relative z-10">
                <Sparkles size={24} className="text-[#A7F36F]" />

                <h2 className="mt-5 font-display text-2xl font-semibold">
                  Gemini demo scenario
                </h2>

                <p className="mt-3 text-sm leading-7 text-white/55">
                  Generate a fresh entrepreneurship scenario from Gemini instead
                  of using one hardcoded farmer example.
                </p>

                <button
                  type="button"
                  onClick={fillDemoScenario}
                  disabled={demoLoading}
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
                      Fill demo scenario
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
