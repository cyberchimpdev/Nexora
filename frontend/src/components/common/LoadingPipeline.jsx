import { CheckCircle2, Loader2 } from "lucide-react";

const steps = [
  "Reading founder input",
  "Evaluating market clarity",
  "Estimating budget feasibility",
  "Scoring investment readiness",
  "Preparing investor summary",
];

function LoadingPipeline({ activeStep = 0 }) {
  return (
    <div className="rounded-xl border border-borderSoft bg-white p-6 soft-shadow">
      <h3 className="font-display text-lg font-semibold">Analyzing concept</h3>
      <p className="mt-2 text-sm text-textSecondary">
        Nexora is converting your idea into an investor-readable startup
        concept.
      </p>

      <div className="mt-6 space-y-3">
        {steps.map((step, index) => {
          const completed = index < activeStep;
          const active = index === activeStep;

          return (
            <div
              key={step}
              className={`flex items-center gap-3 rounded-xl border px-4 py-3 transition ${
                completed
                  ? "border-emerald-200 bg-emerald-50"
                  : active
                  ? "border-emerald-100 bg-white"
                  : "border-borderSoft bg-panel"
              }`}
            >
              <div className="flex h-8 w-8 items-center justify-center">
                {completed ? (
                  <CheckCircle2 size={18} className="text-emerald-600" />
                ) : active ? (
                  <Loader2 size={18} className="animate-spin text-emerald-600" />
                ) : (
                  <div className="h-2 w-2 rounded-full bg-slate-300" />
                )}
              </div>

              <div className="flex-1">
                <div className={`text-sm font-medium ${completed || active ? "text-emerald-800" : "text-textSecondary"}`}>
                  {step}
                </div>
                <div className="text-xs text-slate-400">{completed ? "Completed" : active ? "In progress" : "Pending"}</div>
              </div>

              <div className="w-16">
                <div className="h-2 rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${completed ? "bg-emerald-600" : active ? "bg-emerald-400" : "bg-slate-200"}`}
                    style={{ width: completed ? "100%" : active ? "40%" : "6%" }}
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
