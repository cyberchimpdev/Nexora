function Textarea({ label, error, className = "", ...props }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-800">
        {label}
      </span>
      <textarea className={`textarea-base ${className}`} {...props} />
      {error ? (
        <p className="mt-2 text-xs font-medium text-rose-500">{error}</p>
      ) : null}
    </label>
  );
}

export default Textarea;
