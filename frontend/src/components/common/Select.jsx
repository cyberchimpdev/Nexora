function Select({ label, error, children, className = "", ...props }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-800">
        {label}
      </span>
      <select className={`input-base ${className}`} {...props}>
        {children}
      </select>
      {error ? (
        <p className="mt-2 text-xs font-medium text-rose-500">{error}</p>
      ) : null}
    </label>
  );
}

export default Select;
