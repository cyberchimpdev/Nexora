import { Eye, Plus, Send, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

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

function MyConceptsPage() {
  const [concepts, setConcepts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadConcepts = async () => {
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
    };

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
      description="Manage your startup concepts, drafts, and marketplace-ready opportunities."
    >
      <section className="relative overflow-hidden rounded-[34px] bg-[#07120D] p-6 text-white shadow-xl shadow-slate-900/10 sm:p-8 soft-shadow">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#A7F36F]/15 blur-[90px]" />

        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Badge variant="success">Founder Portfolio</Badge>
            <h2 className="mt-5 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Startup concepts built for investor review.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/55">
              Track draft concepts, publish validated reports, and manage
              startup opportunities from a single founder workspace.
            </p>
          </div>

          <Link to="/entrepreneur/analyzer">
            <Button className="bg-[#A7F36F] text-black hover:bg-[#8EEA5A]">
              <Plus size={17} />
              New Concept
            </Button>
          </Link>
        </div>
      </section>

      <section className="mt-6 grid gap-5 md:grid-cols-3">
        <div className="card p-6">
          <p className="text-sm font-medium text-slate-500">Total Concepts</p>
          <p className="mt-3 font-display text-4xl font-semibold">
            {concepts.length}
          </p>
        </div>

        <div className="card p-6">
          <p className="text-sm font-medium text-slate-500">Published</p>
          <p className="mt-3 font-display text-4xl font-semibold text-emerald-700">
            {publishedCount}
          </p>
        </div>

        <div className="card p-6">
          <p className="text-sm font-medium text-slate-500">Drafts</p>
          <p className="mt-3 font-display text-4xl font-semibold text-amber-600">
            {draftCount}
          </p>
        </div>
      </section>

      {error ? (
        <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">
          {error}
        </div>
      ) : null}

      {loading ? (
        <section className="mt-6 grid gap-5 lg:grid-cols-2">
          {[1, 2].map((item) => (
            <div
              key={item}
              className="h-80 animate-pulse rounded-[30px] border border-slate-200 bg-white p-6"
            >
              <div className="h-5 w-32 rounded bg-slate-200" />
              <div className="mt-5 h-8 w-56 rounded bg-slate-200" />
              <div className="mt-4 h-4 w-full rounded bg-slate-200" />
              <div className="mt-2 h-4 w-2/3 rounded bg-slate-200" />
            </div>
          ))}
        </section>
      ) : concepts.length === 0 ? (
        <section className="mt-6 rounded-[34px] border border-slate-200 bg-white p-10 text-center shadow-sm soft-shadow">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#07120D] text-[#A7F36F]">
            <Plus size={28} />
          </div>

          <h3 className="mt-5 font-display text-3xl font-semibold">
            No concepts yet
          </h3>

          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-500">
            Start with the analyzer and convert your raw idea into an
            investor-readable startup concept.
          </p>

          <Link to="/entrepreneur/analyzer">
            <Button className="mt-6 bg-[#07120D] hover:bg-black">
              <Plus size={17} />
              Analyze First Concept
            </Button>
          </Link>
        </section>
      ) : (
        <section className="mt-6 grid gap-5 lg:grid-cols-2">
          {concepts.map((concept) => (
            <article key={concept.id} className="card p-6">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="info">{concept.category}</Badge>
                    <Badge variant={statusVariant(concept.is_published)}>
                      {concept.is_published ? "Published" : "Draft"}
                    </Badge>
                    <Badge variant={riskVariant(concept.risk_level)}>
                      {concept.risk_level?.toUpperCase()} Risk
                    </Badge>
                  </div>

                  <h3 className="mt-5 font-display text-3xl font-semibold tracking-tight">
                    {concept.name}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {concept.pitch_summary || concept.solution}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ["Feasibility", concept.feasibility_score],
                  ["Market", concept.market_score],
                  ["Readiness", concept.investment_readiness_score],
                  ["Impact", concept.impact_score],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl bg-slate-50 p-4">
                    <p className="font-display text-2xl font-semibold">
                      {value}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">{label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-[#F0FFE3] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
                    Funding Need
                  </p>
                  <p className="mt-2 text-sm font-bold text-emerald-950">
                    NPR{" "}
                    {Number(concept.required_investment || 0).toLocaleString()}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Stage
                  </p>
                  <p className="mt-2 text-sm font-bold">{concept.stage}</p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Location
                  </p>
                  <p className="mt-2 text-sm font-bold">{concept.location}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link to={`/entrepreneur/concepts/${concept.id}`}>
                  <Button variant="secondary">
                    <Eye size={17} />
                    View Details
                  </Button>
                </Link>

                <Button
                  disabled={actionId === concept.id}
                  onClick={() => handleTogglePublish(concept.id)}
                  className={
                    concept.is_published
                      ? "bg-slate-900 hover:bg-black"
                      : "bg-[#07120D] hover:bg-black"
                  }
                >
                  <Send size={17} />
                  {concept.is_published ? "Unpublish" : "Publish"}
                </Button>

                <Button
                  variant="danger"
                  disabled={actionId === concept.id}
                  onClick={() => handleDelete(concept.id)}
                >
                  <Trash2 size={17} />
                  Delete
                </Button>
              </div>
            </article>
          ))}
        </section>
      )}
    </AppLayout>
  );
}

export default MyConceptsPage;
