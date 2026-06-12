import DealStatusBadge from "./DealStatusBadge";

function ConversationItem({ conversation, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-[1.75rem] border p-4 text-left transition ${
        active
          ? "border-primary bg-emerald-50 shadow-lg shadow-emerald-200/60"
          : "border-borderSoft bg-white hover:border-slate-300 hover:shadow-sm"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-textPrimary">
            {conversation.startup_name}
          </h3>
          <p className="mt-1 truncate text-xs text-textSecondary">
            {conversation.participant_name}
          </p>
        </div>

        {conversation.unread_count > 0 ? (
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-semibold text-white">
            {conversation.unread_count}
          </span>
        ) : null}
      </div>

      <p className="mt-3 line-clamp-2 text-xs leading-5 text-textSecondary">
        {conversation.last_message}
      </p>

      <div className="mt-4 flex items-center justify-between gap-3">
        <DealStatusBadge status={conversation.status} />
        <span className="text-xs text-textSecondary">
          {conversation.updated_at}
        </span>
      </div>
    </button>
  );
}

export default ConversationItem;
