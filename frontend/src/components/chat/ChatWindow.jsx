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
}) {
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const cleanMessage = message.trim();
    if (!cleanMessage || sending) return;

    setSending(true);

    try {
      await onSendMessage(conversation.id, cleanMessage);
      setMessage("");
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="flex h-full min-h-0 flex-col bg-[var(--surface)]">
      <header className="border-b border-[var(--border-soft)] bg-[var(--panel)] px-4 py-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#A7F36F] text-black">
              <UserRound size={20} />
            </div>

            <div className="min-w-0">
              <h2 className="truncate font-display text-xl font-black tracking-[-0.05em] text-[var(--text-primary)] sm:text-2xl">
                {conversation.startup_name}
              </h2>

              <p className="mt-1 truncate text-sm font-semibold text-[var(--text-secondary)]">
                {conversation.participant_role}: {conversation.participant_name}
              </p>
            </div>
          </div>

          {currentRole === "investor" ? (
            <select
              value={conversation.status || "interested"}
              onChange={(event) =>
                onStatusChange(conversation.id, event.target.value)
              }
              className="h-11 w-full rounded-full border border-[var(--border-soft)] bg-[var(--panel-soft)] px-4 text-sm font-black capitalize text-[var(--text-primary)] outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 sm:w-52"
            >
              {statuses.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          ) : (
            <span className="inline-flex w-fit rounded-full border border-[var(--border-soft)] bg-[var(--panel-soft)] px-4 py-2 text-xs font-black uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              {conversation.status?.replace("_", " ") || "Interested"}
            </span>
          )}
        </div>
      </header>

      <div className="scrollbar-clean min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6">
        {conversation.messages.length === 0 ? (
          <div className="flex h-full items-center justify-center">
            <div className="max-w-md rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 text-center shadow-sm">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#A7F36F] text-black">
                <Send size={22} />
              </div>

              <h3 className="mt-5 font-display text-2xl font-black tracking-[-0.05em]">
                Start the conversation
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                Discuss solution, use of funds, customer proof, revenue logic,
                and execution timeline.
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
                    className={`max-w-[82%] rounded-[1.6rem] px-4 py-3 shadow-sm sm:max-w-[68%] ${
                      mine
                        ? "bg-[#A7F36F] text-black"
                        : "border border-[var(--border-soft)] bg-[var(--panel)] text-[var(--text-primary)]"
                    }`}
                  >
                    <p className="whitespace-pre-wrap text-sm leading-7">
                      {item.body}
                    </p>

                    <p
                      className={`mt-2 text-[11px] font-bold ${
                        mine ? "text-black/50" : "text-[var(--text-secondary)]"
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

      <form
        onSubmit={handleSubmit}
        className="border-t border-[var(--border-soft)] bg-[var(--panel)] px-4 py-4 sm:px-6"
      >
        <div className="flex w-full flex-col gap-3 rounded-[1.75rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-3 shadow-sm sm:flex-row sm:items-end">
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Write your message..."
            rows={1}
            className="min-h-12 flex-1 resize-none rounded-[1.35rem] border border-transparent bg-[var(--panel)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-secondary)] focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
          />

          <button
            type="submit"
            disabled={!message.trim() || sending}
            className="inline-flex h-12 w-full items-center justify-center rounded-[1.35rem] bg-[#A7F36F] text-black transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50 sm:w-12"
          >
            <Send size={18} />
          </button>
        </div>
      </form>
    </section>
  );
}

export default ChatWindow;
