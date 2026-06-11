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
    <div className="rounded-xl border border-borderSoft bg-white p-6">
      <h3 className="font-display text-xl font-semibold">Analyzing concept</h3>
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
                completed || active
                  ? "border-emerald-200 bg-emerald-50"
                  : "border-borderSoft bg-panel"
              }`}
            >
              {completed ? (
                <CheckCircle2 size={18} className="text-primary" />
              ) : active ? (
                <Loader2 size={18} className="animate-spin text-primary" />
              ) : (
                <div className="h-[18px] w-[18px] rounded-full border border-slate-300" />
              )}

              <span
                className={`text-sm font-medium ${
                  completed || active
                    ? "text-emerald-800"
                    : "text-textSecondary"
                }`}
              >
                {step}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default LoadingPipeline;
