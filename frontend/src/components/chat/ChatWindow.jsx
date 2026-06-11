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

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!message.trim()) return;

    onSendMessage(conversation.id, message.trim());
    setMessage("");
  };

  return (
    <section className="flex h-full flex-col bg-slate-50">
      <header className="border-b border-slate-200 bg-white px-5 py-4">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#07120D] text-[#A7F36F]">
              <UserRound size={22} />
            </div>

            <div>
              <h2 className="font-display text-2xl font-semibold">
                {conversation.startup_name}
              </h2>
              <p className="text-sm text-slate-500">
                {conversation.participant_name} ·{" "}
                {conversation.participant_role}
              </p>
            </div>
          </div>

          {currentRole === "investor" ? (
            <select
              value={conversation.status}
              onChange={(event) =>
                onStatusChange(conversation.id, event.target.value)
              }
              className="h-11 rounded-2xl border border-slate-200 bg-white px-4 text-sm font-medium capitalize outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
            >
              {statuses.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          ) : (
            <span className="w-fit rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold capitalize text-slate-600">
              {conversation.status?.replace("_", " ")}
            </span>
          )}
        </div>
      </header>

      <div className="scrollbar-clean flex-1 space-y-4 overflow-y-auto p-5">
        {conversation.messages.length === 0 ? (
          <div className="flex h-full items-center justify-center">
            <div className="max-w-md rounded-[30px] border border-slate-200 bg-white p-8 text-center shadow-sm">
              <h3 className="font-display text-2xl font-semibold">
                Start the conversation
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-500">
                Discuss funding needs, use of funds, market proof, and founder
                execution plan.
              </p>
            </div>
          </div>
        ) : (
          conversation.messages.map((item) => {
            const mine = item.sender === currentRole;

            return (
              <div
                key={item.id}
                className={`flex ${mine ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[78%] rounded-3xl px-5 py-4 shadow-sm ${
                    mine
                      ? "bg-[#07120D] text-white"
                      : "border border-slate-200 bg-white text-slate-950"
                  }`}
                >
                  <p className="text-sm leading-7">{item.body}</p>
                  <p
                    className={`mt-2 text-[11px] ${
                      mine ? "text-white/40" : "text-slate-400"
                    }`}
                  >
                    {item.created_at}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="border-t border-slate-200 bg-white p-4"
      >
        <div className="flex items-end gap-3 rounded-[26px] border border-slate-200 bg-slate-50 p-2">
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Write a focused deal message..."
            rows={1}
            className="max-h-32 min-h-11 flex-1 resize-none bg-transparent px-3 py-3 text-sm outline-none placeholder:text-slate-400"
          />

          <button
            type="submit"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#07120D] text-[#A7F36F] transition hover:bg-black"
          >
            <Send size={18} />
          </button>
        </div>
      </form>
    </section>
  );
}

export default ChatWindow;
