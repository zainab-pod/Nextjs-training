export default function Badge({ label }) {
  return (
    <span className="rounded-lg border border-amber-300 bg-amber-100 px-4 py-3 text-sm font-bold text-amber-900">
      {label}
    </span>
  );
}
