import {
  ArrowRight,
  Eye,
  Filter,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";

import AppLayout from "../components/common/AppLayout";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Select from "../components/common/Select";
import { getMarketplaceStartups } from "../services/startupService";

function riskVariant(risk) {
  if (risk === "low") return "success";
  if (risk === "high") return "danger";
  return "warning";
}

function MarketplacePage() {
  const [startups, setStartups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState({
    search: "",
    category: "all",
    risk: "all",
    minScore: "0",
  });

  useEffect(() => {
    async function loadStartups() {
      try {
        const data = await getMarketplaceStartups();
        setStartups(data);
      } catch {
        setError("Failed to load marketplace startups.");
      } finally {
        setLoading(false);
      }
    }

    loadStartups();
  }, []);

  const filteredConcepts = useMemo(() => {
    return startups.filter((startup) => {
      const query = filters.search.toLowerCase();

      const searchMatch =
        startup.name.toLowerCase().includes(query) ||
        startup.pitch_summary?.toLowerCase().includes(query) ||
        startup.solution?.toLowerCase().includes(query);

      const categoryMatch =
        filters.category === "all" || startup.category === filters.category;

      const riskMatch =
        filters.risk === "all" || startup.risk_level === filters.risk;

      const scoreMatch =
        Number(startup.feasibility_score) >= Number(filters.minScore);

      return searchMatch && categoryMatch && riskMatch && scoreMatch;
    });
  }, [startups, filters]);

  const categories = [...new Set(startups.map((startup) => startup.category))];

  return (
    <AppLayout
      title="Marketplace"
      description="Browse published startup opportunities and review investment fit."
    >
      <section className="relative overflow-hidden rounded-[34px] bg-[#07120D] p-6 text-white shadow-xl shadow-slate-900/10 sm:p-8 soft-shadow">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#A7F36F]/15 blur-[90px]" />

        <div className="relative z-10 grid gap-8 xl:grid-cols-[1fr_0.42fr] xl:items-center">
          <div>
            <Badge variant="success">Investor Marketplace</Badge>

            <h2 className="mt-5 max-w-4xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Discover startup opportunities with useful signals.
            </h2>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/58">
              Filter published concepts by category, risk level, feasibility
              score, funding need, and market fit.
            </p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/6 p-5 backdrop-blur soft-shadow">
            <Filter size={24} className="text-[#A7F36F]" />
            <h3 className="mt-5 font-display text-2xl font-semibold">
              Deal flow filters
            </h3>
            <p className="mt-3 text-sm leading-7 text-white/55">
              Start with readiness score, then inspect funding need and risk.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-6 rounded-[30px] border border-slate-200 bg-white p-5 shadow-sm soft-shadow">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-2xl bg-[#07120D] p-3 text-[#A7F36F]">
            <SlidersHorizontal size={20} />
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold">
              Filter opportunities
            </h2>
            <p className="text-sm text-slate-500">
              Narrow the marketplace to relevant startup concepts.
            </p>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="relative">
            <Search
              size={17}
              className="absolute left-3 top-9.5 text-slate-400"
            />
            <Input
              label="Search"
              value={filters.search}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  search: event.target.value,
                }))
              }
              placeholder="Search startup name, summary, or solution..."
              className="pl-10"
            />
          </div>

          <Select
            label="Category"
            value={filters.category}
            onChange={(event) =>
              setFilters((current) => ({
                ...current,
                category: event.target.value,
              }))
            }
          >
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </Select>

          <Select
            label="Risk"
            value={filters.risk}
            onChange={(event) =>
              setFilters((current) => ({
                ...current,
                risk: event.target.value,
              }))
            }
          >
            <option value="all">All risk levels</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </Select>

          <Input
            label="Minimum Score"
            type="number"
            value={filters.minScore}
            onChange={(event) =>
              setFilters((current) => ({
                ...current,
                minScore: event.target.value,
              }))
            }
          />
        </div>
      </section>

      {error ? (
        <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">
          {error}
        </div>
      ) : null}

      {loading ? (
        <section className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-96 animate-pulse rounded-[30px] border border-slate-200 bg-white p-6"
            />
          ))}
        </section>
      ) : filteredConcepts.length === 0 ? (
        <section className="mt-6 rounded-[34px] border border-slate-200 bg-white p-10 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#07120D] text-[#A7F36F]">
            <Search size={28} />
          </div>

          <h2 className="mt-5 font-display text-3xl font-semibold">
            No startups found
          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-500">
            Try adjusting filters or ask entrepreneurs to publish concepts.
          </p>
        </section>
      ) : (
        <section className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredConcepts.map((startup) => (
            <article key={startup.id} className="card overflow-hidden">
              <div className="bg-[#07120D] p-5 text-white">
                <div className="flex items-start justify-between gap-4">
                  <Badge variant="success">{startup.category}</Badge>
                  <Badge variant={riskVariant(startup.risk_level)}>
                    {startup.risk_level?.toUpperCase()}
                  </Badge>
                </div>

                <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight">
                  {startup.name}
                </h2>

                <p className="mt-3 line-clamp-3 text-sm leading-7 text-white/55">
                  {startup.pitch_summary || startup.solution}
                </p>
              </div>

              <div className="p-5">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-[#F0FFE3] p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
                      Feasibility
                    </p>
                    <p className="mt-2 font-display text-3xl font-semibold text-emerald-950">
                      {startup.feasibility_score}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Readiness
                    </p>
                    <p className="mt-2 font-display text-3xl font-semibold">
                      {startup.investment_readiness_score}
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs text-slate-500">Investment</p>
                    <p className="mt-1 font-bold">
                      NPR {Number(startup.required_investment).toLocaleString()}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs text-slate-500">Location</p>
                    <p className="mt-1 font-bold">{startup.location}</p>
                  </div>
                </div>

                <Link to={`/investor/startups/${startup.id}`}>
                  <Button className="mt-5 w-full bg-[#07120D] hover:bg-black">
                    <Eye size={17} />
                    View Startup
                    <ArrowRight size={16} />
                  </Button>
                </Link>
              </div>
            </article>
          ))}
        </section>
      )}
    </AppLayout>
  );
}

export default MarketplacePage;
