import { Save, Settings2, WalletCards } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import AppLayout from "../components/common/AppLayout";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Select from "../components/common/Select";
import Badge from "../components/common/Badge";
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

function PreferenceBlock({ title, description, children }) {
  return (
    <section className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#A7F36F] text-black">
          <Settings2 size={21} />
        </div>

        <div>
          <h2 className="font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
            {title}
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">{description}</p>
        </div>
      </div>

      {children}
    </section>
  );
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

    const minBudget = Number(form.min_budget);
    const maxBudget = Number(form.max_budget);
    const minScore = Number(form.min_feasibility_score);

    if (minBudget < 0 || maxBudget < 0) {
      setError("Budget values cannot be negative.");
      setSaving(false);
      return;
    }

    if (maxBudget < minBudget) {
      setError("Maximum budget must be greater than minimum budget.");
      setSaving(false);
      return;
    }

    if (minScore < 0 || minScore > 100) {
      setError("Minimum feasibility score must be between 0 and 100.");
      setSaving(false);
      return;
    }

    const payload = {
      min_budget: minBudget,
      max_budget: maxBudget,
      preferred_categories: textToArray(form.preferred_categories),
      preferred_locations: textToArray(form.preferred_locations),
      max_risk_level: form.max_risk_level,
      min_feasibility_score: minScore,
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
      description="Tune marketplace matching and startup recommendations."
    >
      <motion.section
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative overflow-hidden rounded-[2.5rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm sm:p-8"
      >
        <div className="pointer-events-none absolute right-[-7rem] top-[-7rem] h-72 w-72 rounded-full bg-[#A7F36F]/20 blur-[110px]" />

        <div className="relative">
          <Badge variant="success">Match Configuration</Badge>

          <h1 className="mt-5 max-w-4xl font-display text-4xl font-black leading-tight tracking-[-0.06em] text-[var(--text-primary)] sm:text-5xl">
            Control what startups appear first.
          </h1>

          <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--text-secondary)]">
            Set your investment range, preferred sectors, locations, risk
            tolerance, and minimum feasibility score.
          </p>
        </div>
      </motion.section>

      {loading ? (
        <div className="mt-6 h-96 animate-pulse rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)]" />
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {saved && (
            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm font-bold text-emerald-500">
              Preferences saved successfully.
            </div>
          )}

          {error && (
            <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm font-bold text-rose-500">
              {error}
            </div>
          )}

          <PreferenceBlock
            title="Budget Range"
            description="Only prioritize startups within this funding range."
          >
            <div className="grid gap-4 md:grid-cols-2">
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
            </div>
          </PreferenceBlock>

          <PreferenceBlock
            title="Sector & Location"
            description="Use comma-separated values for categories and locations."
          >
            <div className="grid gap-4 md:grid-cols-2">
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
            </div>
          </PreferenceBlock>

          <PreferenceBlock
            title="Risk & Score"
            description="Control the minimum quality threshold for matches."
          >
            <div className="grid gap-4 md:grid-cols-2">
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
          </PreferenceBlock>

          <PreferenceBlock
            title="Return Preference"
            description="Describe what kind of return profile you prefer."
          >
            <Input
              label="Expected Return Preference"
              value={form.expected_return_preference}
              onChange={(event) =>
                updateField("expected_return_preference", event.target.value)
              }
              placeholder="Medium-term sustainable return"
              required
            />
          </PreferenceBlock>

          <section className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#A7F36F] text-black">
                <WalletCards size={21} />
              </div>

              <div>
                <h2 className="font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
                  Current Matching Logic
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">
                  How Nexora uses these preferences.
                </p>
              </div>
            </div>

            <p className="rounded-[1.5rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-5 text-sm font-semibold leading-7 text-[var(--text-secondary)]">
              Nexora prioritizes startups within your budget range, matching
              your categories and locations, below or equal to your maximum risk
              level, and above your selected feasibility score.
            </p>
          </section>

          <Button
            type="submit"
            disabled={saving}
            className="bg-[#A7F36F] text-black hover:bg-white"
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
