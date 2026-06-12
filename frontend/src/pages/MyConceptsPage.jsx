import { Eye, Plus, Send, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import AppLayout from "../components/common/AppLayout";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import {
  deleteStartup,
  getMyStartups,
  togglePublishStartup,
} from "../services/startupService";

function riskVariant(risk) {
  if (risk === "low") return "success";
  if (risk === "high") return "danger";
  return "warning";
}

function statusVariant(isPublished) {
  return isPublished ? "success" : "neutral";
}

function formatMoney(value) {
  return `NPR ${Number(value || 0).toLocaleString()}`;
}

function StatBox({ label, value, accent = false }) {
  return (
    <div
      className={`rounded-[1.5rem] border p-4 ${
        accent
          ? "border-[#A7F36F]/40 bg-[#A7F36F]/12"
          : "border-[var(--border-soft)] bg-[var(--panel-soft)]"
      }`}
    >
      <p className="text-xs font-black uppercase tracking-wide text-[var(--text-secondary)]">
        {label}
      </p>
      <p className="mt-1 font-display text-3xl font-black tracking-[-0.06em] text-[var(--text-primary)]">
        {value}
      </p>
    </div>
  );
}

function MyConceptsPage() {
  const [concepts, setConcepts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadConcepts() {
      setLoading(true);
      setError("");

      try {
        const data = await getMyStartups();
        setConcepts(data);
      } catch {
        setError(
          "Failed to load concepts. Check backend server and authentication.",
        );
      } finally {
        setLoading(false);
      }
    }

    loadConcepts();
  }, []);

  const handleTogglePublish = async (id) => {
    setActionId(id);
    setError("");

    try {
      const updated = await togglePublishStartup(id);
      setConcepts((current) =>
        current.map((concept) => (concept.id === id ? updated : concept)),
      );
    } catch {
      setError("Failed to update publish status.");
    } finally {
      setActionId(null);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Delete this startup concept?");
    if (!confirmed) return;

    setActionId(id);
    setError("");

    try {
      await deleteStartup(id);
      setConcepts((current) => current.filter((concept) => concept.id !== id));
    } catch {
      setError("Failed to delete concept.");
    } finally {
      setActionId(null);
    }
  };

  const publishedCount = concepts.filter(
    (concept) => concept.is_published,
  ).length;
  const draftCount = concepts.length - publishedCount;

  return (
    <AppLayout
      title="My Concepts"
      description="Manage saved startup concepts, drafts, and marketplace visibility."
    >
      <motion.section
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative overflow-hidden rounded-[2.5rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm sm:p-8"
      >
        <div className="pointer-events-none absolute right-[-7rem] top-[-7rem] h-72 w-72 rounded-full bg-[#A7F36F]/20 blur-[110px]" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Badge variant="success">Founder Portfolio</Badge>

            <h1 className="mt-5 max-w-4xl font-display text-4xl font-black leading-tight tracking-[-0.06em] text-[var(--text-primary)] sm:text-5xl">
              Manage your startup concepts.
            </h1>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--text-secondary)]">
              Review drafts, publish validated concepts, and keep your founder
              portfolio ready for investor discovery.
            </p>
          </div>

          <Link to="/entrepreneur/analyzer">
            <Button className="bg-[#A7F36F] text-black hover:bg-white">
              <Plus size={17} />
              New Concept
            </Button>
          </Link>
        </div>
      </motion.section>

      <section className="mt-6 grid gap-4 md:grid-cols-3">
        <StatBox label="Total Concepts" value={concepts.length} accent />
        <StatBox label="Published" value={publishedCount} />
        <StatBox label="Drafts" value={draftCount} />
      </section>

      {error && (
        <div className="mt-6 rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm font-bold text-rose-500">
          {error}
        </div>
      )}

      {loading ? (
        <section className="mt-6 space-y-4">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-64 animate-pulse rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)]"
            />
          ))}
        </section>
      ) : concepts.length === 0 ? (
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 rounded-[2.5rem] border border-[var(--border-soft)] bg-[var(--panel)] p-10 text-center shadow-sm"
        >
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-[#A7F36F] text-black">
            <Plus size={28} />
          </div>

          <h2 className="mt-5 font-display text-3xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
            No concepts yet
          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[var(--text-secondary)]">
            Start with the analyzer and convert your raw idea into a structured
            startup concept.
          </p>

          <Link to="/entrepreneur/analyzer">
            <Button className="mt-6 bg-[#A7F36F] text-black hover:bg-white">
              <Plus size={17} />
              Analyze First Concept
            </Button>
          </Link>
        </motion.section>
      ) : (
        <section className="mt-6 space-y-4">
          {concepts.map((concept, index) => (
            <motion.article
              key={concept.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
              className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]"
            >
              <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="info">
                      {concept.category || "Startup"}
                    </Badge>
                    <Badge variant={statusVariant(concept.is_published)}>
                      {concept.is_published ? "Published" : "Draft"}
                    </Badge>
                    <Badge variant={riskVariant(concept.risk_level)}>
                      {(concept.risk_level || "medium").toUpperCase()} Risk
                    </Badge>
                  </div>

                  <h2 className="mt-5 font-display text-3xl font-black leading-tight tracking-[-0.06em] text-[var(--text-primary)]">
                    {concept.name}
                  </h2>

                  <p className="mt-3 line-clamp-2 max-w-4xl text-sm leading-7 text-[var(--text-secondary)]">
                    {concept.pitch_summary ||
                      concept.problem ||
                      "No public summary provided yet."}
                  </p>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
                  <Link to={`/entrepreneur/concepts/${concept.id}`}>
                    <Button variant="secondary" className="w-full">
                      <Eye size={17} />
                      View
                    </Button>
                  </Link>

                  <Button
                    disabled={actionId === concept.id}
                    onClick={() => handleTogglePublish(concept.id)}
                    className="w-full bg-[#A7F36F] text-black hover:bg-white"
                  >
                    <Send size={17} />
                    {concept.is_published ? "Unpublish" : "Publish"}
                  </Button>

                  <Button
                    variant="danger"
                    disabled={actionId === concept.id}
                    onClick={() => handleDelete(concept.id)}
                    className="w-full"
                  >
                    <Trash2 size={17} />
                    Delete
                  </Button>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <StatBox
                  label="Feasibility"
                  value={concept.feasibility_score || 0}
                  accent
                />
                <StatBox label="Market" value={concept.market_score || 0} />
                <StatBox
                  label="Readiness"
                  value={concept.investment_readiness_score || 0}
                />
                <StatBox label="Impact" value={concept.impact_score || 0} />
              </div>

              <div className="mt-4 grid gap-3 md:grid-cols-3">
                <div className="rounded-[1.5rem] border border-[#A7F36F]/40 bg-[#A7F36F]/12 p-4">
                  <p className="text-xs font-black uppercase tracking-wide text-emerald-500">
                    Funding Need
                  </p>
                  <p className="mt-2 text-sm font-black text-[var(--text-primary)]">
                    {formatMoney(concept.required_investment)}
                  </p>
                </div>

                <div className="rounded-[1.5rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-4">
                  <p className="text-xs font-black uppercase tracking-wide text-[var(--text-secondary)]">
                    Stage
                  </p>
                  <p className="mt-2 text-sm font-black text-[var(--text-primary)]">
                    {concept.stage || "Idea"}
                  </p>
                </div>

                <div className="rounded-[1.5rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-4">
                  <p className="text-xs font-black uppercase tracking-wide text-[var(--text-secondary)]">
                    Location
                  </p>
                  <p className="mt-2 text-sm font-black text-[var(--text-primary)]">
                    {concept.location || "Not specified"}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </section>
      )}
    </AppLayout>
  );
}

export default MyConceptsPage;
