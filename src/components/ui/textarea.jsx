export function Textarea({ className = '', ...props }) {
  return <textarea className={`w-full rounded-xl border border-white/80 bg-white/80 px-3 py-2 outline-none focus:ring-2 focus:ring-pink-200 ${className}`} {...props} />;
}
