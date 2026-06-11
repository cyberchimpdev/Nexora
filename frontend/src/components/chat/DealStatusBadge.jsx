const statusMap = {
  interested: "border-amber-200 bg-amber-50 text-amber-700",
  negotiating: "border-indigo-200 bg-indigo-50 text-indigo-700",
  deal_started: "border-emerald-200 bg-emerald-50 text-emerald-700",
  rejected: "border-rose-200 bg-rose-50 text-rose-700",
};

const labels = {
  interested: "Interested",
  negotiating: "Negotiating",
  deal_started: "Deal Started",
  rejected: "Rejected",
};

function DealStatusBadge({ status }) {
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${
        statusMap[status] || statusMap.interested
      }`}
    >
      {labels[status] || "Interested"}
    </span>
  );
}

export default DealStatusBadge;
