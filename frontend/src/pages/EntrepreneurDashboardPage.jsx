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
import { motion } from "framer-motion";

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

const pipeline = [
  {
    icon: Lightbulb,
    title: "Analyze",
    text: "Convert raw ideas into structured validation reports.",
  },
  {
    icon: Target,
    title: "Improve",
    text: "Refine weak signals, risk, budget, and readiness.",
  },
  {
    icon: TrendingUp,
    title: "Publish",
    text: "Move validated concepts into investor discovery.",
  },
];

function EntrepreneurDashboardPage() {
  const { user } = useAuth();

  return (
    <AppLayout
      title="Founder Workspace"
      description="Validate concepts, monitor readiness, and manage investor conversations."
    >
      <motion.section
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative overflow-hidden rounded-[2.5rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-[var(--shadow-soft)] sm:p-8"
      >
        <div className="pointer-events-none absolute right-[-7rem] top-[-7rem] h-72 w-72 rounded-full bg-[#A7F36F]/20 blur-[110px]" />

        <div className="relative grid gap-8 lg:grid-cols-[1fr_0.42fr] lg:items-center">
          <div>
            <Badge variant="success">Founder Mode</Badge>

            <h1 className="mt-5 max-w-3xl font-display text-4xl font-black leading-tight tracking-[-0.06em] text-[var(--text-primary)] sm:text-5xl">
              Welcome, {user?.full_name || "Founder"}.
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--text-secondary)]">
              Build investor-ready concepts with clear feasibility, risk,
              funding, and market-readiness signals.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link to="/entrepreneur/analyzer">
                <Button className="bg-[#A7F36F] text-black hover:bg-white">
                  <Plus size={17} />
                  Analyze New Concept
                </Button>
              </Link>

              <Link to="/entrepreneur/concepts">
                <Button variant="secondary">
                  View Concepts
                  <ArrowRight size={17} />
                </Button>
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-5">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-emerald-500">
              Next Action
            </p>
            <h2 className="mt-4 font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
              Improve readiness.
            </h2>
            <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
              Add clearer use of funds, customer proof, and revenue assumptions
              before investor outreach.
            </p>
          </div>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.08 }}
        className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4"
      >
        <ScoreCard label="Feasibility Avg." value="86" tone="emerald" />
        <ScoreCard label="Market Avg." value="82" tone="indigo" />
        <ScoreCard label="Readiness Avg." value="78" tone="amber" />
        <ScoreCard label="Impact Avg." value="88" tone="emerald" />
      </motion.section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_0.82fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm"
        >
          <div className="mb-6">
            <h2 className="font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
              Founder Pipeline
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Move from raw idea to investor discovery.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {pipeline.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-[1.5rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-5 transition hover:-translate-y-0.5 hover:bg-[var(--panel)]"
              >
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#A7F36F] text-black">
                  <Icon size={21} />
                </div>

                <h3 className="mt-5 font-display text-xl font-black tracking-[-0.04em] text-[var(--text-primary)]">
                  {title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm"
        >
          <h2 className="font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
            Conversation Activity
          </h2>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Latest investor message and deal updates.
          </p>

          <div className="mt-5 rounded-[1.5rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-4">
            <div className="flex items-start gap-3">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#A7F36F] text-black">
                <MessageCircle size={19} />
              </div>

              <div>
                <p className="text-sm font-black text-[var(--text-primary)]">
                  New interest in FarmFresh Rescue
                </p>

                <p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">
                  Investor asked about use of funds and supplier onboarding.
                </p>

                <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-[var(--text-secondary)]">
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
        </motion.div>
      </section>

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="mt-6 rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm"
      >
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
              Recent Concepts
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Latest concepts and readiness status.
            </p>
          </div>

          <Link to="/entrepreneur/concepts">
            <Button variant="secondary">
              View All
              <ArrowRight size={16} />
            </Button>
          </Link>
        </div>

        <div className="overflow-hidden rounded-[1.5rem] border border-[var(--border-soft)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-[var(--panel-soft)] text-xs uppercase tracking-wide text-[var(--text-secondary)]">
                <tr>
                  <th className="px-4 py-3 font-black">Concept</th>
                  <th className="px-4 py-3 font-black">Category</th>
                  <th className="px-4 py-3 font-black">Risk</th>
                  <th className="px-4 py-3 font-black">Readiness</th>
                  <th className="px-4 py-3 font-black">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[var(--border-soft)] bg-[var(--panel)]">
                {recentConcepts.map((concept) => (
                  <tr
                    key={concept.id}
                    className="transition hover:bg-[var(--panel-soft)]"
                  >
                    <td className="px-4 py-4 font-black text-[var(--text-primary)]">
                      {concept.name}
                    </td>

                    <td className="px-4 py-4 text-[var(--text-secondary)]">
                      {concept.category}
                    </td>

                    <td className="px-4 py-4">
                      <Badge
                        variant={concept.risk === "Low" ? "success" : "warning"}
                      >
                        {concept.risk}
                      </Badge>
                    </td>

                    <td className="px-4 py-4 font-bold text-[var(--text-primary)]">
                      {concept.readiness}
                    </td>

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
        </div>
      </motion.section>
    </AppLayout>
  );
}

export default EntrepreneurDashboardPage;
