import Image from "next/image";
import QuestCard from "../components/QuestCard";

const quests = [
  {
    title: "Practice React components",
    category: "React",
    level: "Easy",
    status: "In progress"
  },
  {
    title: "Build three Next.js routes",
    category: "Next.js",
    level: "Medium",
    status: "Today"
  },
  {
    title: "Style pages with Tailwind",
    category: "CSS",
    level: "Easy",
    status: "Ready"
  }
];

export default function HomePage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-12">
      <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">
            Today&apos;s dashboard
          </p>
          <h1 className="mt-3 text-4xl font-black text-stone-950 md:text-5xl">
            Turn your tasks into quests.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-700">
            Quest Tracker is a simple static Next.js site. It shows what i learned this week and can be used for next week to track my progress. It is a fun way to stay motivated and see how much i have accomplished.
          </p>
        </div>

        <div className="rounded-lg border border-stone-300 bg-white p-4 shadow-sm">
          <Image
            src="/quest-map.svg"
            alt="A colorful quest map showing progress points"
            width={640}
            height={420}
            priority
            className="rounded-lg"
          />
          <div className="mt-5 px-2 pb-2">
            <p className="text-sm font-bold text-stone-500">Quest points</p>
            <p className="mt-2 text-5xl font-black text-emerald-700">120</p>
            <p className="mt-3 text-sm text-stone-600">
              Earned by completing small learning tasks this week.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {quests.map((quest) => (
          <QuestCard
            key={quest.title}
            title={quest.title}
            category={quest.category}
            level={quest.level}
            status={quest.status}
          />
        ))}
      </div>
    </section>
  );
}
