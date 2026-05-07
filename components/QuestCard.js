export default function QuestCard({ title, category, level, status }) {
  return (
    <article className="rounded-lg border border-stone-300 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
          {category}
        </span>
        <span className="text-sm font-semibold text-stone-500">{status}</span>
      </div>

      <h2 className="text-lg font-bold text-stone-950">{title}</h2>
      <p className="mt-2 text-sm text-stone-600">Difficulty: {level}</p>
    </article>
  );
}
