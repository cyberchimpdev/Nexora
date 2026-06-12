import { motion } from "framer-motion";

function ScoreCard({ label, value, tone = "emerald" }) {
  const safeValue = Math.min(Math.max(Number(value || 0), 0), 100);

  const toneMap = {
    emerald: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    indigo: "text-indigo-500 bg-indigo-500/10 border-indigo-500/20",
    amber: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    rose: "text-rose-500 bg-rose-500/10 border-rose-500/20",
  };

  const barMap = {
    emerald: "bg-emerald-500",
    indigo: "bg-indigo-500",
    amber: "bg-amber-500",
    rose: "bg-rose-500",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-5 shadow-sm"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase tracking-wide text-[var(--text-secondary)]">
            {label}
          </p>

          <p className="mt-2 font-display text-4xl font-black tracking-[-0.07em] text-[var(--text-primary)]">
            {safeValue}
          </p>
        </div>

        <div
          className={`grid h-14 w-14 place-items-center rounded-3xl border ${
            toneMap[tone] || toneMap.emerald
          }`}
        >
          <span className="font-display text-xl font-black">{safeValue}</span>
        </div>
      </div>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-500/10">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${safeValue}%` }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className={`h-full rounded-full ${barMap[tone] || barMap.emerald}`}
        />
      </div>
    </motion.div>
  );
}

export default ScoreCard;
