import { ArrowRight, Bookmark, Eye, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import AppLayout from "../components/common/AppLayout";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import { getWatchlist, removeFromWatchlist } from "../services/investorService";

function riskVariant(risk) {
  if (risk === "low") return "success";
  if (risk === "high") return "danger";
  return "warning";
}

function WatchlistPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);
  const [error, setError] = useState("");

  async function loadWatchlist() {
    setLoading(true);
    setError("");

    try {
      const data = await getWatchlist();
      setItems(data);
    } catch {
      setError("Failed to load watchlist.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let mounted = true;

    (async () => {
      if (!mounted) return;
      await loadWatchlist();
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const handleRemove = async (watchlistId) => {
    setActionId(watchlistId);
    setError("");

    try {
      await removeFromWatchlist(watchlistId);
      setItems((current) => current.filter((item) => item.id !== watchlistId));
    } catch {
      setError("Failed to remove startup from watchlist.");
    } finally {
      setActionId(null);
    }
  };

  return (
    <AppLayout
      title="Watchlist"
      description="Track saved startup concepts and review them later."
    >
      <section className="relative overflow-hidden rounded-[34px] bg-[#07120D] p-6 text-white shadow-xl shadow-slate-900/10 sm:p-8">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#A7F36F]/15 blur-[90px]" />

        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Badge variant="success">Saved Deal Flow</Badge>

            <h2 className="mt-5 max-w-4xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Keep promising opportunities close.
            </h2>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/58">
              Save interesting startups from the marketplace, compare their
              readiness, and return when you are ready to contact the founder.
            </p>
          </div>

          <Link to="/investor/marketplace">
            <Button className="bg-[#A7F36F] text-black hover:bg-[#8EEA5A]">
              Open Marketplace
              <ArrowRight size={17} />
            </Button>
          </Link>
        </div>
      </section>

      <section className="mt-6 grid gap-5 md:grid-cols-3">
        <div className="card p-6">
          <p className="text-sm font-medium text-slate-500">Saved Startups</p>
          <p className="mt-3 font-display text-4xl font-semibold">
            {items.length}
          </p>
        </div>

        <div className="card p-6">
          <p className="text-sm font-medium text-slate-500">High Feasibility</p>
          <p className="mt-3 font-display text-4xl font-semibold text-emerald-700">
            {
              items.filter(
                (item) =>
                  Number(item.startup_detail?.feasibility_score || 0) >= 80,
              ).length
            }
          </p>
        </div>

        <div className="card p-6">
          <p className="text-sm font-medium text-slate-500">Review Queue</p>
          <p className="mt-3 font-display text-4xl font-semibold text-amber-600">
            {items.length}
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
              className="h-80 animate-pulse rounded-[30px] border border-slate-200 bg-white"
            />
          ))}
        </section>
      ) : items.length === 0 ? (
        <section className="mt-6 rounded-[34px] border border-slate-200 bg-white p-10 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#07120D] text-[#A7F36F]">
            <Bookmark size={28} />
          </div>

          <h2 className="mt-5 font-display text-3xl font-semibold">
            Watchlist is empty
          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-500">
            Add startups from the marketplace to build your review queue.
          </p>

          <Link to="/investor/marketplace">
            <Button className="mt-6 bg-[#07120D] hover:bg-black">
              Browse Marketplace
              <ArrowRight size={17} />
            </Button>
          </Link>
        </section>
      ) : (
        <section className="mt-6 grid gap-5 lg:grid-cols-2">
          {items.map((item) => {
            const startup = item.startup_detail;

            return (
              <article key={item.id} className="card overflow-hidden">
                <div className="bg-[#07120D] p-6 text-white">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <Badge variant="success">{startup.category}</Badge>
                    <Badge variant={riskVariant(startup.risk_level)}>
                      {startup.risk_level?.toUpperCase()} Risk
                    </Badge>
                  </div>

                  <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight">
                    {startup.name}
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-white/55">
                    {startup.pitch_summary || startup.solution}
                  </p>
                </div>

                <div className="p-6">
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[
                      ["Feasibility", startup.feasibility_score],
                      ["Market", startup.market_score],
                      ["Readiness", startup.investment_readiness_score],
                      ["Impact", startup.impact_score],
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-2xl bg-slate-50 p-4">
                        <p className="font-display text-2xl font-semibold">
                          {value}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">{label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    <div className="rounded-2xl bg-[#F0FFE3] p-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
                        Investment
                      </p>
                      <p className="mt-2 text-sm font-bold text-emerald-950">
                        NPR{" "}
                        {Number(
                          startup.required_investment || 0,
                        ).toLocaleString()}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-slate-50 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                        Location
                      </p>
                      <p className="mt-2 text-sm font-bold">
                        {startup.location}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-slate-50 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                        Stage
                      </p>
                      <p className="mt-2 text-sm font-bold">{startup.stage}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <Link to={`/investor/startups/${startup.id}`}>
                      <Button variant="secondary">
                        <Eye size={17} />
                        Review Startup
                      </Button>
                    </Link>

                    <Button
                      variant="danger"
                      disabled={actionId === item.id}
                      onClick={() => handleRemove(item.id)}
                    >
                      <Trash2 size={17} />
                      Remove
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </AppLayout>
  );
}

export default WatchlistPage;
