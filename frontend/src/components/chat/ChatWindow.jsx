import { Send, UserRound } from "lucide-react";
import { useState } from "react";

const statuses = [
  { value: "interested", label: "Interested" },
  { value: "negotiating", label: "Negotiating" },
  { value: "deal_started", label: "Deal Started" },
  { value: "rejected", label: "Rejected" },
];

function ChatWindow({
  conversation,
  currentRole,
  onSendMessage,
  onStatusChange,
  onOpenProfile,
}) {
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!message.trim()) return;

    onSendMessage(conversation.id, message.trim());
    setMessage("");
  };

  return (
    <section className="flex h-full min-h-0 flex-col bg-slate-100">
      <header className="border-b border-slate-200 bg-white px-4 py-3 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={() => onOpenProfile?.(conversation)}
            className="group flex items-center gap-3 text-left"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-3xl bg-slate-900 text-emerald-300 shadow-sm transition hover:scale-[1.02]">
              <UserRound size={20} />
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-slate-950">
                {conversation.startup_name}
              </h2>
              <span className="text-sm text-slate-500 transition group-hover:text-slate-900">
                {conversation.participant_name} · {conversation.participant_role}
              </span>
            </div>
          </button>

          {currentRole === "investor" ? (
            <select
              value={conversation.status}
              onChange={(event) =>
                onStatusChange(conversation.id, event.target.value)
              }
              className="input-base w-full max-w-xs rounded-3xl border-slate-200 bg-white px-4 text-sm font-medium capitalize focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
            >
              {statuses.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          ) : (
            <span className="inline-flex rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-600 shadow-sm">
              {conversation.status?.replace("_", " ")}
            </span>
          )}
        </div>
      </header>

      <div className="scrollbar-clean flex-1 min-h-0 overflow-y-auto p-4 pb-6">
        {conversation.messages.length === 0 ? (
          <div className="flex h-full items-center justify-center">
            <div className="max-w-md rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="font-display text-2xl font-semibold text-slate-950">
                Start the conversation
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-500">
                Discuss funding needs, use of funds, market proof, and founder execution plan.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {conversation.messages.map((item) => {
              const mine = item.sender === currentRole;

              return (
                <div
                  key={item.id}
                  className={`flex ${mine ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[65%] rounded-3xl px-4 py-3 shadow-sm ${
                      mine
                        ? "bg-slate-950 text-white shadow-slate-900/10"
                        : "border border-slate-200 bg-white text-slate-950"
                    }`}
                  >
                    <p className="text-sm leading-7">{item.body}</p>
                    <p
                      className={`mt-3 text-[11px] ${
                        mine ? "text-white/50" : "text-slate-400"
                      }`}
                    >
                      {item.created_at}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="sticky bottom-0 z-10 border-t border-slate-200 bg-white px-4 py-4">
        <div className="flex w-full flex-col gap-3 rounded-3xl border border-slate-200 bg-slate-50 px-3 py-3 shadow-sm sm:flex-row sm:items-end">
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Write a focused deal message..."
            rows={1}
            className="min-h-12 flex-1 resize-none rounded-3xl border border-transparent bg-white px-4 py-3 text-sm text-slate-900 outline-none shadow-sm placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
          />

          <button
            type="submit"
            className="inline-flex h-12 w-full items-center justify-center rounded-3xl bg-slate-950 text-emerald-300 transition hover:bg-slate-900 sm:w-12"
          >
            <Send size={18} />
          </button>
        </div>
      </form>
    </section>
  );
}

export default ChatWindow;
