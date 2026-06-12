import {
  ArrowRight,
  Clock3,
  Lightbulb,
  MessageCircle,
  Plus,
  Target,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";

import AppLayout from "../components/common/AppLayout";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import ScoreCard from "../components/common/ScoreCard";
import useAuth from "../hooks/useAuth";

const recentConcepts = [
  {
    id: 1,
    name: "FarmFresh Rescue",
    category: "Agriculture / Food",
    risk: "Medium",
    readiness: 78,
    status: "Published",
  },
  {
    id: 2,
    name: "SkillBridge Local",
    category: "Education",
    risk: "Low",
    readiness: 82,
    status: "Draft",
  },
];

function EntrepreneurDashboardPage() {
  const { user } = useAuth();

  return (
    <AppLayout
      title="Founder Workspace"
      description="Validate concepts, track readiness, and manage investor conversations."
    >
      <section className="relative overflow-hidden rounded-[34px] bg-[#07120D] p-6 text-white shadow-xl shadow-slate-900/10 sm:p-8">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#A7F36F]/15 blur-[90px]" />
        <div className="relative z-10 grid gap-6 lg:grid-cols-[1fr_0.42fr] lg:items-center">
          <div>
            <Badge variant="success">Founder Mode</Badge>
            <h2 className="mt-5 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Welcome, {user?.full_name || "Founder"}.
              <br />
              <h4 className="mt-5 max-w-3xl font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                Build your next investor-ready concept.
              </h4>
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/55">
              Start with a raw problem, generate a structured startup report,
              publish to marketplace, and open focused deal conversations.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link to="/entrepreneur/analyzer">
                <Button className="bg-[#A7F36F] text-black hover:bg-[#8EEA5A]">
                  <Plus size={17} />
                  Analyze New Concept
                </Button>
              </Link>
              <Link to="/entrepreneur/concepts">
                <Button variant="secondary">
                  View My Concepts
                  <ArrowRight size={17} />
                </Button>
              </Link>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/6 p-5 backdrop-blur">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/35">
              Recommended action
            </p>
            <h3 className="mt-4 font-display text-2xl font-semibold">
              Strengthen investment readiness.
            </h3>
            <p className="mt-3 text-sm leading-6 text-white/55">
              Concepts with clear use of funds, target customer proof, and
              realistic revenue assumptions perform better.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <ScoreCard label="Feasibility Avg." value="86" tone="emerald" />
        <ScoreCard label="Market Avg." value="82" tone="indigo" />
        <ScoreCard label="Readiness Avg." value="78" tone="amber" />
        <ScoreCard label="Impact Avg." value="88" tone="emerald" />
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_0.82fr]">
        <div className="card p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-semibold">
                Founder Pipeline
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Your concept journey from idea to investor chat.
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                icon: Lightbulb,
                title: "Analyze",
                text: "Turn raw ideas into structured reports.",
              },
              {
                icon: Target,
                title: "Improve",
                text: "Review scores, budget, risk, and pitch.",
              },
              {
                icon: TrendingUp,
                title: "Publish",
                text: "Send the concept to investor marketplace.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-slate-200 bg-slate-50 p-5"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#07120D] text-[#A7F36F]">
                    <Icon size={21} />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card p-6">
          <h2 className="font-display text-2xl font-semibold">
            Conversation Activity
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Investor messages and deal-stage updates.
          </p>

          <div className="mt-5 rounded-3xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                <MessageCircle size={19} />
              </div>
              <div>
                <p className="text-sm font-semibold">
                  New investor interest in FarmFresh Rescue
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Investor asked about NPR 80,000 use of funds.
                </p>
                <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
                  <Clock3 size={14} />5 minutes ago
                </div>
              </div>
            </div>
          </div>

          <Link to="/messages">
            <Button variant="secondary" className="mt-5 w-full">
              Open Messages
              <ArrowRight size={16} />
            </Button>
          </Link>
        </div>
      </section>

      <section className="mt-6 rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold">
              Recent Concepts
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Latest startup concepts and readiness state.
            </p>
          </div>

          <Link to="/entrepreneur/concepts">
            <Button variant="secondary">
              View All
              <ArrowRight size={16} />
            </Button>
          </Link>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 font-semibold">Concept</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Risk</th>
                <th className="px-4 py-3 font-semibold">Readiness</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {recentConcepts.map((concept) => (
                <tr key={concept.id} className="hover:bg-slate-50">
                  <td className="px-4 py-4 font-semibold">{concept.name}</td>
                  <td className="px-4 py-4 text-slate-500">
                    {concept.category}
                  </td>
                  <td className="px-4 py-4">
                    <Badge
                      variant={concept.risk === "Low" ? "success" : "warning"}
                    >
                      {concept.risk}
                    </Badge>
                  </td>
                  <td className="px-4 py-4">{concept.readiness}</td>
                  <td className="px-4 py-4">
                    <Badge
                      variant={
                        concept.status === "Published" ? "info" : "neutral"
                      }
                    >
                      {concept.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </AppLayout>
  );
}

export default EntrepreneurDashboardPage;
