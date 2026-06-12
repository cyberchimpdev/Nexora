import { motion } from "framer-motion";

function ScoreCard({ label, value, tone = "emerald" }) {
  const safeValue = Math.min(Number(value || 0), 100);

  const toneMap = {
    emerald: "text-emerald-700 bg-emerald-50",
    indigo: "text-indigo-700 bg-indigo-50",
    amber: "text-amber-700 bg-amber-50",
    rose: "text-rose-700 bg-rose-50",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-5"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-slate-500">{label}</p>
          <p className="text-2xl font-semibold text-slate-950">{safeValue}</p>
        </div>

        <div className="relative inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-white/50 soft-shadow">
          <div className={`absolute inset-0 rounded-3xl ${toneMap[tone]} opacity-10`} />
          <span className="font-display text-xl font-bold text-slate-900">{safeValue}</span>
        </div>
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${safeValue}%` }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className={`h-full rounded-full ${
            tone === "emerald"
              ? "bg-emerald-600"
              : tone === "indigo"
              ? "bg-indigo-600"
              : tone === "amber"
              ? "bg-amber-500"
              : "bg-rose-500"
          }`}
        />
      </div>
    </motion.div>
  );
}

export default ScoreCard;
