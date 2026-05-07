export default function AddQuestPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-12">
      <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">
        Add a quest
      </p>
      <h1 className="mt-3 text-4xl font-black text-stone-950">
        Plan your next task.
      </h1>
      <p className="mt-4 text-lg leading-8 text-stone-700">
        This page is static, so the form does not save yet. It is here to show
        how a real task tracker screen could look.
      </p>

      <form className="mt-10 rounded-lg border border-stone-300 bg-white p-6 shadow-sm">
        <label className="block">
          <span className="text-sm font-bold text-stone-700">Quest title</span>
          <input
            className="mt-2 w-full rounded-lg border border-stone-300 px-4 py-3 text-stone-900 outline-none focus:border-emerald-600"
            placeholder="Example: Review JSX basics"
            type="text"
          />
        </label>

        <label className="mt-5 block">
          <span className="text-sm font-bold text-stone-700">Category</span>
          <select className="mt-2 w-full rounded-lg border border-stone-300 px-4 py-3 text-stone-900 outline-none focus:border-emerald-600">
            <option>React</option>
            <option>Next.js</option>
            <option>Python</option>
            <option>git</option>
            <option>Styling</option>
            <option>Personal</option>
            <option>AWS</option>
            <option>Next.js</option>
            <option>Data Agent</option>
            <option>Other</option>
          </select>
        </label>

        <label className="mt-5 block">
          <span className="text-sm font-bold text-stone-700">Quest note</span>
          <textarea
            className="mt-2 min-h-28 w-full rounded-lg border border-stone-300 px-4 py-3 text-stone-900 outline-none focus:border-emerald-600"
            placeholder="Write a short note about this task."
          />
        </label>

        <button
          className="mt-6 rounded-lg bg-emerald-700 px-5 py-3 font-bold text-white hover:bg-emerald-800"
          type="button"
        >
          Add Quest
        </button>
      </form>
    </section>
  );
}
