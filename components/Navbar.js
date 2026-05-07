import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-stone-300 bg-[#f7f3ea]">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-xl font-bold">
          Quest Tracker
        </Link>

        <div className="flex gap-4 text-sm font-medium text-stone-700">
          <Link href="/" className="hover:text-emerald-700">
            Home
          </Link>
          <Link href="/add" className="hover:text-emerald-700">
            Add Quest
          </Link>
          <Link href="/progress" className="hover:text-emerald-700">
            Progress
          </Link>
        </div>
      </nav>
    </header>
  );
}
