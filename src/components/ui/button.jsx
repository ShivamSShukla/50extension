export function Button({ className = '', children, ...props }) {
  return (
    <button
      className={`rounded-2xl px-4 py-2 font-semibold transition hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
