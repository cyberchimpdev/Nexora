import { CheckCircle2, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

import logo from "../../assets/logo.png";

const steps = [
  "Reading founder input",
  "Evaluating market clarity",
  "Estimating budget feasibility",
  "Scoring investment readiness",
  "Preparing founder report",
];

function LoadingPipeline({ activeStep = 0 }) {
  return (
    <div className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="relative shrink-0">
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-white p-1 shadow-sm"
          >
            <img
              src={logo}
              alt="Nexora"
              className="h-full w-full object-contain"
            />
          </motion.div>

          <div className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full border border-[var(--panel)] bg-[#A7F36F] text-black">
            <Loader2 size={13} className="animate-spin" />
          </div>
        </div>

        <div>
          <h3 className="font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
            Analyzing concept
          </h3>

          <p className="mt-1 text-sm leading-6 text-[var(--text-secondary)]">
            Nexora is converting your founder input into a structured startup
            report.
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {steps.map((step, index) => {
          const completed = index < activeStep;
          const active = index === activeStep;

          return (
            <div
              key={step}
              className={`flex items-center gap-3 rounded-[1.5rem] border px-4 py-3 transition ${
                completed
                  ? "border-[#A7F36F]/40 bg-[#A7F36F]/12"
                  : active
                    ? "border-emerald-500/25 bg-emerald-500/10"
                    : "border-[var(--border-soft)] bg-[var(--panel-soft)]"
              }`}
            >
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-2xl bg-[var(--panel)]">
                {completed ? (
                  <CheckCircle2 size={18} className="text-emerald-500" />
                ) : active ? (
                  <Loader2
                    size={18}
                    className="animate-spin text-emerald-500"
                  />
                ) : (
                  <div className="h-2.5 w-2.5 rounded-full bg-[var(--text-secondary)]/35" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p
                  className={`truncate text-sm font-black ${
                    completed || active
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)]"
                  }`}
                >
                  {step}
                </p>

                <p className="mt-0.5 text-xs font-semibold text-[var(--text-secondary)]">
                  {completed ? "Completed" : active ? "In progress" : "Pending"}
                </p>
              </div>

              <div className="hidden w-20 sm:block">
                <div className="h-2 overflow-hidden rounded-full bg-slate-500/10">
                  <div
                    className={`h-full rounded-full ${
                      completed
                        ? "bg-[#A7F36F]"
                        : active
                          ? "bg-emerald-500"
                          : "bg-slate-400/40"
                    }`}
                    style={{
                      width: completed ? "100%" : active ? "46%" : "8%",
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default LoadingPipeline;
