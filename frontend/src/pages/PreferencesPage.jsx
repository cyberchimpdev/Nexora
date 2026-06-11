import { Save, Settings2, SlidersHorizontal, WalletCards } from "lucide-react";
import { useEffect, useState } from "react";

import AppLayout from "../components/common/AppLayout";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Select from "../components/common/Select";
import {
  getInvestorPreferences,
  saveInvestorPreferences,
} from "../services/investorService";

function arrayToText(value) {
  return Array.isArray(value) ? value.join(", ") : "";
}

function textToArray(value) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function PreferencesPage() {
  const [form, setForm] = useState({
    min_budget: "50000",
    max_budget: "200000",
    preferred_categories: "Agriculture / Food, Education",
    preferred_locations: "Nepal, Kathmandu",
    max_risk_level: "medium",
    min_feasibility_score: "75",
    expected_return_preference: "Medium-term sustainable return",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPreferences() {
      try {
        const data = await getInvestorPreferences();

        setForm({
          min_budget: String(data.min_budget ?? 0),
          max_budget: String(data.max_budget ?? 0),
          preferred_categories: arrayToText(data.preferred_categories),
          preferred_locations: arrayToText(data.preferred_locations),
          max_risk_level: data.max_risk_level || "medium",
          min_feasibility_score: String(data.min_feasibility_score ?? 0),
          expected_return_preference: data.expected_return_preference || "",
        });
      } catch {
        setError("Failed to load investor preferences.");
      } finally {
        setLoading(false);
      }
    }

    loadPreferences();
  }, []);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setSaved(false);
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");

    const payload = {
      min_budget: Number(form.min_budget),
      max_budget: Number(form.max_budget),
      preferred_categories: textToArray(form.preferred_categories),
      preferred_locations: textToArray(form.preferred_locations),
      max_risk_level: form.max_risk_level,
      min_feasibility_score: Number(form.min_feasibility_score),
      expected_return_preference: form.expected_return_preference,
    };

    try {
      await saveInvestorPreferences(payload);
      setSaved(true);
    } catch {
      setError("Failed to save preferences.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppLayout
      title="Investor Preferences"
      description="Tune your deal flow filters and startup matching criteria."
    >
      <section className="relative overflow-hidden rounded-[34px] bg-[#07120D] p-6 text-white shadow-xl shadow-slate-900/10 sm:p-8">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#A7F36F]/15 blur-[90px]" />

        <div className="relative z-10 grid gap-8 xl:grid-cols-[1fr_0.42fr] xl:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#A7F36F]/20 bg-[#A7F36F]/10 px-4 py-2 text-sm font-semibold text-[#D6FFB8]">
              <SlidersHorizontal size={16} />
              Match Configuration
            </div>

            <h2 className="mt-5 max-w-4xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Tell Nexora what kind of startups you want to see.
            </h2>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/58">
              Your preferences control matched startups, dashboard
              recommendations, and marketplace filtering logic.
            </p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/6 p-5 backdrop-blur">
            <WalletCards size={24} className="text-[#A7F36F]" />
            <h3 className="mt-5 font-display text-2xl font-semibold">
              Budget fit first
            </h3>
            <p className="mt-3 text-sm leading-7 text-white/55">
              Concepts outside your investment range are excluded from primary
              matches.
            </p>
          </div>
        </div>
      </section>

      {loading ? (
        <div className="mt-6 h-96 max-w-4xl animate-pulse rounded-[30px] border border-slate-200 bg-white" />
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-6 max-w-4xl rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm sm:p-7"
        >
          <div className="mb-6 flex items-start gap-4 rounded-[26px] bg-[#F0FFE3] p-4">
            <div className="rounded-2xl bg-[#07120D] p-3 text-[#A7F36F]">
              <Settings2 size={22} />
            </div>

            <div>
              <h2 className="font-display text-2xl font-semibold">
                Matching Rules
              </h2>
              <p className="mt-1 text-sm leading-6 text-emerald-950/70">
                Define your budget range, preferred sectors, locations, and
                score threshold.
              </p>
            </div>
          </div>

          {saved ? (
            <div className="mb-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
              Preferences saved successfully.
            </div>
          ) : null}

          {error ? (
            <div className="mb-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">
              {error}
            </div>
          ) : null}

          <div className="grid gap-5 md:grid-cols-2">
            <Input
              label="Minimum Budget"
              type="number"
              min="0"
              value={form.min_budget}
              onChange={(event) =>
                updateField("min_budget", event.target.value)
              }
              required
            />

            <Input
              label="Maximum Budget"
              type="number"
              min="0"
              value={form.max_budget}
              onChange={(event) =>
                updateField("max_budget", event.target.value)
              }
              required
            />

            <Input
              label="Preferred Categories"
              value={form.preferred_categories}
              onChange={(event) =>
                updateField("preferred_categories", event.target.value)
              }
              placeholder="Agriculture / Food, Education"
              required
            />

            <Input
              label="Preferred Locations"
              value={form.preferred_locations}
              onChange={(event) =>
                updateField("preferred_locations", event.target.value)
              }
              placeholder="Nepal, Kathmandu"
              required
            />

            <Select
              label="Maximum Risk Level"
              value={form.max_risk_level}
              onChange={(event) =>
                updateField("max_risk_level", event.target.value)
              }
            >
              <option value="low">Low only</option>
              <option value="medium">Low to Medium</option>
              <option value="high">Any risk level</option>
            </Select>

            <Input
              label="Minimum Feasibility Score"
              type="number"
              min="0"
              max="100"
              value={form.min_feasibility_score}
              onChange={(event) =>
                updateField("min_feasibility_score", event.target.value)
              }
              required
            />
          </div>

          <div className="mt-5">
            <Input
              label="Expected Return Preference"
              value={form.expected_return_preference}
              onChange={(event) =>
                updateField("expected_return_preference", event.target.value)
              }
              required
            />
          </div>

          <div className="mt-6 rounded-3xl bg-slate-50 p-5">
            <h3 className="font-display text-xl font-semibold">
              Current Matching Logic
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Nexora prioritizes startups within your budget range, matching
              your categories and locations, below or equal to your maximum risk
              level, and above your selected feasibility score.
            </p>
          </div>

          <Button
            type="submit"
            disabled={saving}
            className="mt-6 bg-[#07120D] hover:bg-black"
          >
            <Save size={17} />
            {saving ? "Saving..." : "Save Preferences"}
          </Button>
        </form>
      )}
    </AppLayout>
  );
}

export default PreferencesPage;
