import { Search, UserRound } from "lucide-react";
import { useNavigate } from "react-router-dom";

function ConversationList({
  conversations = [],
  activeConversationId,
  onSelectConversation,
  search = "",
  onSearchChange,
}) {
  const navigate = useNavigate();

  const getParticipantId = (conversation) => {
    return (
      conversation?.participant_id ||
      conversation?.participant?.id ||
      conversation?.other_user_id ||
      null
    );
  };

  const openProfile = (event, conversation) => {
    event.stopPropagation();

    const userId = getParticipantId(conversation);

    if (!userId) {
      console.error("participant_id missing from conversation:", conversation);
      return;
    }

    navigate(`/profile/${userId}`);
  };

  return (
    <aside className="flex h-full min-h-0 flex-col border-r border-[var(--border-soft)] bg-[var(--panel)]">
      <div className="border-b border-[var(--border-soft)] px-4 py-4">
        <h1 className="font-display text-xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
          Messages
        </h1>

        <p className="mt-1 text-xs font-semibold text-[var(--text-secondary)]">
          Founder-investor conversations
        </p>

        <div className="relative mt-4">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
          />

          <input
            value={search}
            onChange={(event) => onSearchChange?.(event.target.value)}
            placeholder="Search conversations..."
            className="h-11 w-full rounded-2xl border border-[var(--border-soft)] bg-[var(--panel-soft)] px-4 pl-11 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-secondary)] focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
          />
        </div>
      </div>

      <div className="scrollbar-clean min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-3">
        {conversations.length === 0 ? (
          <div className="rounded-3xl border border-[var(--border-soft)] bg-[var(--panel-soft)] p-5 text-center">
            <p className="text-sm font-black text-[var(--text-primary)]">
              No conversations
            </p>

            <p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">
              Startup chats will appear here.
            </p>
          </div>
        ) : (
          conversations.map((conversation) => {
            const active = conversation.id === activeConversationId;
            const participantId = getParticipantId(conversation);
            const participantName =
              conversation.participant_name || "Nexora User";
            const participantRole = conversation.participant_role || "User";

            return (
              <div
                key={conversation.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelectConversation?.(conversation.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onSelectConversation?.(conversation.id);
                  }
                }}
                className={`rounded-3xl border px-4 py-4 text-left transition ${
                  active
                    ? "border-[#A7F36F] bg-[#A7F36F]/12 shadow-sm"
                    : "border-[var(--border-soft)] bg-[var(--panel)] hover:bg-[var(--panel-soft)]"
                }`}
              >
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    onClick={(event) => openProfile(event, conversation)}
                    disabled={!participantId}
                    title={
                      participantId ? "View profile" : "Profile unavailable"
                    }
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-[#A7F36F] text-black transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <UserRound size={18} />
                  </button>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-black text-[var(--text-primary)]">
                      {conversation.startup_name || "Startup Conversation"}
                    </p>

                    <button
                      type="button"
                      onClick={(event) => openProfile(event, conversation)}
                      disabled={!participantId}
                      title={
                        participantId ? "View profile" : "Profile unavailable"
                      }
                      className="mt-1 block max-w-full truncate text-left text-xs font-semibold text-[var(--text-secondary)] transition hover:text-emerald-500 disabled:cursor-not-allowed disabled:hover:text-[var(--text-secondary)]"
                    >
                      {participantRole}: {participantName}
                    </button>

                    {conversation.last_message && (
                      <p className="mt-2 line-clamp-1 text-xs text-[var(--text-secondary)]">
                        {conversation.last_message}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
}

export default ConversationList;
