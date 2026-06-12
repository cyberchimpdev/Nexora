import { MessageCircle, Search } from "lucide-react";

function ConversationList({
  conversations,
  activeConversationId,
  onSelectConversation,
  search,
  onSearchChange,
}) {
  return (
    <aside className="flex h-full min-h-0 flex-col border-r border-[var(--border-soft)] bg-[var(--panel)]">
      <div className="shrink-0 border-b border-[var(--border-soft)] px-4 py-4">
        <h1 className="font-display text-xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
          Messages
        </h1>

        <p className="mt-1 text-xs font-semibold text-[var(--text-secondary)]">
          Founder-investor chats
        </p>

        <div className="relative mt-4">
          <Search
            size={17}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
          />

          <input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search..."
            className="h-10 w-full rounded-2xl border border-[var(--border-soft)] bg-[var(--panel-soft)] px-4 pl-10 text-sm font-semibold text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-secondary)] focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
          />
        </div>
      </div>

      <div className="scrollbar-clean min-h-0 flex-1 overflow-y-auto px-3 py-3">
        {conversations.length === 0 ? (
          <div className="rounded-[1.5rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-5 text-center">
            <div className="mx-auto grid h-11 w-11 place-items-center rounded-2xl bg-[#A7F36F] text-black">
              <MessageCircle size={19} />
            </div>

            <p className="mt-4 text-sm font-black text-[var(--text-primary)]">
              No conversations
            </p>

            <p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">
              Chats will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {conversations.map((conversation) => {
              const active = conversation.id === activeConversationId;

              return (
                <button
                  key={conversation.id}
                  type="button"
                  onClick={() => onSelectConversation(conversation.id)}
                  className={`w-full rounded-[1.25rem] border px-3 py-3 text-left transition hover:-translate-y-0.5 ${
                    active
                      ? "border-[#A7F36F] bg-[#A7F36F]/12"
                      : "border-[var(--border-soft)] bg-[var(--panel-soft)] hover:bg-[var(--panel)]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-black tracking-[-0.04em] text-[var(--text-primary)]">
                        {conversation.startup_name}
                      </p>

                      <p className="mt-0.5 truncate text-[11px] font-bold text-[var(--text-secondary)]">
                        {conversation.participant_role}:{" "}
                        {conversation.participant_name}
                      </p>
                    </div>

                    {conversation.unread_count > 0 && (
                      <span className="grid h-5 min-w-5 shrink-0 place-items-center rounded-full bg-[#A7F36F] px-1.5 text-[10px] font-black text-black">
                        {conversation.unread_count}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 line-clamp-1 text-[11px] leading-5 text-[var(--text-secondary)]">
                    {conversation.last_message}
                  </p>

                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="max-w-[130px] truncate rounded-full border border-[var(--border-soft)] bg-[var(--panel)] px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.1em] text-[var(--text-secondary)]">
                      {conversation.status?.replace("_", " ") || "Interested"}
                    </span>

                    <span className="shrink-0 text-[10px] font-bold text-[var(--text-secondary)]">
                      {conversation.updated_at}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
}

export default ConversationList;
