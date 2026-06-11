import { Search } from "lucide-react";

function ConversationList({
  conversations,
  activeConversationId,
  onSelectConversation,
  search,
  onSearchChange,
}) {
  return (
    <aside className="flex h-full flex-col border-r border-slate-200 bg-white">
      <div className="border-b border-slate-200 p-4">
        <h1 className="font-display text-2xl font-semibold tracking-tight">
          Deal Chats
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Founder-investor conversations.
        </p>

        <div className="relative mt-4">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search conversations..."
            className="h-11 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-10 pr-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
          />
        </div>
      </div>

      <div className="scrollbar-clean flex-1 space-y-3 overflow-y-auto p-4">
        {conversations.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-center">
            <p className="text-sm font-semibold text-slate-700">
              No conversations
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Deal chats will appear here.
            </p>
          </div>
        ) : (
          conversations.map((conversation) => {
            const active = conversation.id === activeConversationId;

            return (
              <button
                key={conversation.id}
                type="button"
                onClick={() => onSelectConversation(conversation.id)}
                className={`w-full rounded-3xl border p-4 text-left transition ${
                  active
                    ? "border-[#A7F36F] bg-[#F0FFE3] ring-4 ring-[#A7F36F]/20"
                    : "border-slate-200 bg-white hover:bg-slate-50"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-lg font-semibold">
                      {conversation.startup_name}
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {conversation.participant_name} ·{" "}
                      {conversation.participant_role}
                    </p>
                  </div>

                  {conversation.unread_count > 0 ? (
                    <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-[#07120D] px-2 text-xs font-bold text-[#A7F36F]">
                      {conversation.unread_count}
                    </span>
                  ) : null}
                </div>

                <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-500">
                  {conversation.last_message}
                </p>

                <div className="mt-3 flex items-center justify-between">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold capitalize text-slate-600">
                    {conversation.status?.replace("_", " ")}
                  </span>
                  <span className="text-xs text-slate-400">
                    {conversation.updated_at}
                  </span>
                </div>
              </button>
            );
          })
        )}
      </div>
    </aside>
  );
}

export default ConversationList;
