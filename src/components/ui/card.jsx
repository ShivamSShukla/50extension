export function Card({ className = '', children }) {
  return <div className={`rounded-3xl border border-white/80 bg-white/70 backdrop-blur-md shadow-lg ${className}`}>{children}</div>;
}
