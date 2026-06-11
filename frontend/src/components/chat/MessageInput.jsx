import { Send } from "lucide-react";
import { useState } from "react";

function MessageInput({ onSend }) {
  const [value, setValue] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!value.trim()) return;

    onSend(value.trim());
    setValue("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-end gap-3 border-t border-borderSoft bg-white p-4"
    >
      <textarea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Write a message..."
        rows={1}
        className="max-h-32 min-h-11 flex-1 resize-none rounded-xl border border-borderSoft bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-emerald-500/10"
      />

      <button
        type="submit"
        className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white transition hover:bg-emerald-700 active:scale-[0.98]"
      >
        <Send size={18} />
      </button>
    </form>
  );
}

export default MessageInput;
