import { Search } from "lucide-react";

function ConversationList({
  conversations,
  activeConversationId,
  onSelectConversation,
  onShowProfile,
  search,
  onSearchChange,
}) {
  return (
    <aside className="flex min-h-0 h-full flex-col border-r border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-xl font-semibold tracking-tight text-slate-900">
              Messages
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              All conversations
            </p>
          </div>
        </div>

        <div className="relative mt-4">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search conversations..."
            className="h-11 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 pl-11 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
          />
        </div>
      </div>

      <div className="scrollbar-clean flex-1 min-h-0 overflow-y-auto space-y-3 px-4 py-3">
        {conversations.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-center">
            <p className="text-sm font-semibold text-slate-700">
              No conversations
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Project chats will appear here.
            </p>
          </div>
        ) : (
          conversations.map((conversation) => {
            const active = conversation.id === activeConversationId;

            return (
              <div
                key={conversation.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelectConversation(conversation.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onSelectConversation(conversation.id);
                  }
                }}
                className={`w-full rounded-3xl border px-4 py-4 text-left transition ${
                  active
                    ? "border-[#A7F36F] bg-[#F0FFE3] shadow-sm"
                    : "border-slate-200 bg-white hover:bg-slate-50"
                }`}
              >
                <div className="flex flex-col gap-2">
                  <p className="font-semibold text-slate-950">
                    {conversation.startup_name}
                  </p>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      onShowProfile?.(conversation);
                    }}
                    className="text-left text-xs text-slate-500 transition hover:text-slate-900"
                  >
                    {conversation.participant_role}: {conversation.participant_name}
                  </button>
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
