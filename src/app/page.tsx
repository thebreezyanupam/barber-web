import Link from "next/link";

export default function HomePage() {
  return (
    <section className="space-y-6">
      <h1 className="text-4xl font-bold">XI War</h1>
      <p className="max-w-2xl text-slate-300">
        Build your perfect lineup, then battle in Playing XI War mode with transparent scoring and chemistry.
      </p>
      <div className="flex gap-3">
        <Link href="/builder" className="btn bg-cyan-700/70">
          Open Lineup Builder
        </Link>
        <Link href="/war" className="btn">
          Start Playing XI War
        </Link>
      </div>
    </section>
  );
}
