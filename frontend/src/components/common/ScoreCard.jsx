import { motion } from "framer-motion";

function ScoreCard({ label, value, tone = "emerald" }) {
  const safeValue = Math.min(Number(value || 0), 100);

  const toneMap = {
    emerald: "text-emerald-600 bg-emerald-50",
    indigo: "text-indigo-600 bg-indigo-50",
    amber: "text-amber-600 bg-amber-50",
    rose: "text-rose-600 bg-rose-50",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-5"
    >
      <div
        className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl ${toneMap[tone]}`}
      >
        <span className="font-display text-xl font-semibold">{safeValue}</span>
      </div>

      <p className="text-sm font-medium text-slate-950">{label}</p>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${safeValue}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="h-full rounded-full bg-current"
        />
      </div>
    </motion.div>
  );
}

export default ScoreCard;
