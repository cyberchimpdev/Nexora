import { CheckCheck } from "lucide-react";

function MessageBubble({ message, currentRole }) {
  const isOwnMessage = message.sender === currentRole;

  return (
    <div className={`flex ${isOwnMessage ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[78%] rounded-2xl px-4 py-3 ${
          isOwnMessage
            ? "rounded-br-md bg-primary text-white"
            : "rounded-bl-md bg-slate-100 text-textPrimary"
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
