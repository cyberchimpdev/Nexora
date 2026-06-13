import { ArrowRight, MessageCircle, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

import AppLayout from "../components/common/AppLayout";
import Badge from "../components/common/Badge";
import Input from "../components/common/Input";
import Select from "../components/common/Select";
import { getMarketplaceStartups } from "../services/startupService";

function riskVariant(risk) {
  if (risk === "low") return "success";
  if (risk === "high") return "danger";
  return "warning";
}

function formatMoney(value) {
  const amount = Number(value || 0);

  if (amount >= 100000) return `NPR ${(amount / 100000).toFixed(1)}L`;
  if (amount >= 1000) return `NPR ${(amount / 1000).toFixed(0)}K`;

  return `NPR ${amount.toLocaleString()}`;
}

function SignalBox({ label, value, accent = false }) {
  return (
    <div
      className={`rounded-[1.25rem] border p-4 ${
        accent
          ? "border-[#A7F36F]/40 bg-[#A7F36F]/12"
          : "border-[var(--border-soft)] bg-[var(--panel-soft)]"
      }`}
    >
      <p
        className={`text-xs font-black uppercase tracking-wide ${
          accent ? "text-emerald-500" : "text-[var(--text-secondary)]"
        }`}
      >
        {label}
      </p>

      <p className="mt-1 font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
        {value || "N/A"}
      </p>
    </div>
  );
}

function MarketplacePage() {
  const [startups, setStartups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState({
    search: "",
    category: "all",
    sort: "newest",
  });

  useEffect(() => {
    async function loadStartups() {
      setLoading(true);
      setError("");

      try {
        const data = await getMarketplaceStartups();
        setStartups(Array.isArray(data) ? data : []);
      } catch {
        setError("Failed to load marketplace startups.");
      } finally {
        setLoading(false);
      }
    }

    loadStartups();
  }, []);

  const categories = useMemo(() => {
    return [
      ...new Set(startups.map((startup) => startup.category).filter(Boolean)),
    ];
  }, [startups]);

  const filteredConcepts = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    const filtered = startups.filter((startup) => {
      const name = startup.name?.toLowerCase() || "";
      const category = startup.category?.toLowerCase() || "";
      const summary = startup.pitch_summary?.toLowerCase() || "";
      const problem = startup.problem?.toLowerCase() || "";
      const location = startup.location?.toLowerCase() || "";

      const searchMatch =
        !query ||
        name.includes(query) ||
        category.includes(query) ||
        summary.includes(query) ||
        problem.includes(query) ||
        location.includes(query);

      const categoryMatch =
        filters.category === "all" || startup.category === filters.category;

      return searchMatch && categoryMatch;
    });

    return [...filtered].sort((a, b) => {
      if (filters.sort === "highest_score") {
        return (
          Number(b.feasibility_score || 0) - Number(a.feasibility_score || 0)
        );
      }

      if (filters.sort === "lowest_risk") {
        const riskOrder = { low: 1, medium: 2, high: 3 };
        return (
          (riskOrder[a.risk_level] || 99) - (riskOrder[b.risk_level] || 99)
        );
      }

      return Number(b.id || 0) - Number(a.id || 0);
    });
  }, [startups, filters]);

  return (
    <AppLayout
      title="Marketplace"
      description="Discover startup teasers and start founder conversations."
    >
      <motion.section
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative overflow-hidden rounded-[2.5rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm sm:p-8"
      >
        <div className="pointer-events-none absolute right-[-7rem] top-[-7rem] h-72 w-72 rounded-full bg-[#A7F36F]/20 blur-[110px]" />

        <div className="relative">
          <Badge variant="success">Investor Marketplace</Badge>

          <h1 className="mt-5 max-w-4xl font-display text-4xl font-black leading-tight tracking-[-0.06em] text-[var(--text-primary)] sm:text-5xl">
            Explore startup opportunities.
          </h1>

          <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--text-secondary)]">
            Review concise startup teasers, compare investor-facing signals, and
            open a founder conversation when the opportunity matches your
            thesis.
          </p>
        </div>
      </motion.section>

      <section className="mt-6 rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-5 shadow-sm">
        <div className="grid gap-4 lg:grid-cols-[1fr_220px]">
          <div className="relative">
            <Search
              size={17}
              className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-[var(--text-secondary)]"
            />

            <Input
              value={filters.search}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  search: event.target.value,
                }))
              }
              placeholder="Search startup, category, problem, or location..."
              className="pl-11"
            />
          </div>

          <Select
            value={filters.sort}
            onChange={(event) =>
              setFilters((current) => ({
                ...current,
                sort: event.target.value,
              }))
            }
          >
            <option value="newest">Newest</option>
            <option value="highest_score">Highest Score</option>
            <option value="lowest_risk">Lowest Risk</option>
          </Select>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() =>
              setFilters((current) => ({ ...current, category: "all" }))
            }
            className={`rounded-full border px-4 py-2 text-sm font-black transition ${
              filters.category === "all"
                ? "border-[#A7F36F] bg-[#A7F36F] text-black"
                : "border-[var(--border-soft)] bg-[var(--panel-soft)] text-[var(--text-secondary)] hover:bg-[var(--panel)]"
            }`}
          >
            All
          </button>

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() =>
                setFilters((current) => ({ ...current, category }))
              }
              className={`rounded-full border px-4 py-2 text-sm font-black transition ${
                filters.category === category
                  ? "border-[#A7F36F] bg-[#A7F36F] text-black"
                  : "border-[var(--border-soft)] bg-[var(--panel-soft)] text-[var(--text-secondary)] hover:bg-[var(--panel)]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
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
              className="h-72 animate-pulse rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)]"
            />
          ))}
        </section>
      ) : filteredConcepts.length === 0 ? (
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 rounded-[2.5rem] border border-[var(--border-soft)] bg-[var(--panel)] p-10 text-center shadow-sm"
        >
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-[#A7F36F] text-black">
            <Search size={28} />
          </div>

          <h2 className="mt-5 font-display text-3xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
            No startups found
          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[var(--text-secondary)]">
            Try a different search, category, or sorting option.
          </p>
        </motion.section>
      ) : (
        <section className="mt-6 space-y-4">
          {filteredConcepts.map((startup, index) => (
            <motion.article
              key={startup.id}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
              className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]"
            >
              <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="info">
                      {startup.category || "Startup"}
                    </Badge>
                    <Badge variant={riskVariant(startup.risk_level)}>
                      {(startup.risk_level || "medium").toUpperCase()} Risk
                    </Badge>
                    <Badge variant="neutral">{startup.stage || "Early"}</Badge>
                  </div>

                  <h2 className="mt-5 font-display text-3xl font-black leading-tight tracking-[-0.06em] text-[var(--text-primary)]">
                    {startup.name || "Untitled Startup"}
                  </h2>

                  <p className="mt-3 line-clamp-2 max-w-4xl text-sm leading-7 text-[var(--text-secondary)]">
                    {startup.problem ||
                      startup.pitch_summary ||
                      "Founder has not added a public teaser yet."}
                  </p>
                </div>

                <div className="flex shrink-0 flex-col gap-2 sm:flex-row lg:flex-col">
                  <Link to={`/investor/startups/${startup.id}`}>
                    <button className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border-soft)] bg-[var(--panel-soft)] px-4 py-2 text-sm font-black text-[var(--text-primary)] transition hover:bg-[var(--panel)]">
                      Details
                      <ArrowRight size={15} />
                    </button>
                  </Link>

                  <Link to={`/messages?startup=${startup.id}`}>
                    <button className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#A7F36F] px-4 py-2 text-sm font-black text-black transition hover:bg-white">
                      <MessageCircle size={15} />
                      Chat
                    </button>
                  </Link>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <SignalBox
                  label="Score"
                  value={startup.feasibility_score || 0}
                  accent
                />
                <SignalBox
                  label="Risk"
                  value={startup.risk_level || "Medium"}
                />
                <SignalBox
                  label="Funding"
                  value={formatMoney(startup.required_investment)}
                  accent
                />
                <SignalBox label="Location" value={startup.location || "N/A"} />
              </div>

              <div className="mt-5 rounded-[1.5rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-4">
                <p className="text-xs font-semibold leading-5 text-[var(--text-secondary)]">
                  Solution, use of funds, revenue assumptions, customer proof,
                  and detailed AI report are reserved for founder conversation.
                </p>
              </div>
            </motion.article>
          ))}
        </section>
      )}
    </AppLayout>
  );
}

export default MarketplacePage;
