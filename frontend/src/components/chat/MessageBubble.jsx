import { CheckCheck } from "lucide-react";

function MessageBubble({ message, currentRole }) {
  const isOwnMessage = message.sender === currentRole;

  return (
    <div className={`flex ${isOwnMessage ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[78%] rounded-[1.75rem] px-5 py-4 shadow-sm ${
          isOwnMessage
            ? "rounded-br-[0.9rem] bg-primary text-white"
            : "rounded-bl-[0.9rem] bg-slate-100 text-textPrimary"
        }`}
      >
        <p className="text-sm leading-6">{message.body}</p>

        <div
          className={`mt-2 flex items-center gap-1 text-[11px] ${
            isOwnMessage
              ? "justify-end text-emerald-50/80"
              : "text-textSecondary"
          }`}
        >
          <span>{message.created_at}</span>
          {isOwnMessage ? <CheckCheck size={13} /> : null}
        </div>
      </div>
    </div>
  );
}

export default MessageBubble;
