import Badge from "../../components/Badge";

const badges = [
  "JSX Explorer",
  "Props Starter",
  "Routing Rookie",
  "Tailwind Builder"
];

export default function ProgressPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-12">
      <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">
        Progress
      </p>
      <h1 className="mt-3 text-4xl font-black text-stone-950">
        Learning progress, but make it fun.
      </h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-stone-700">
        This page replaces a plain About page. It explains the purpose of the
        site and shows the skills used to build it.
      </p>

      <div className="mt-10 grid gap-8 md:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-lg border border-stone-300 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-black text-stone-950">
            What this site practices
          </h2>
          <ul className="mt-5 space-y-3 text-stone-700">
            <li>Reusable React components</li>
            <li>Props passed into cards and badges</li>
            <li>File-based routing with the App Router</li>
            <li>A shared layout with navigation</li>
            <li>Tailwind CSS utility classes</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-black text-stone-950">
            Earned badges
          </h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {badges.map((badge) => (
              <Badge key={badge} label={badge} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
