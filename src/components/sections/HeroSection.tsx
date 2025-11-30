import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      <div className="grid-pattern absolute inset-0" aria-hidden />
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 lg:flex-row lg:items-center">
        <div className="z-10 flex-1 space-y-6">
          <div className="badge">Next.js • 100% statically optimized</div>
          <h1 className="text-4xl font-black text-white sm:text-5xl lg:text-6xl">
            Book a chair in seconds.
            <span className="block bg-gradient-to-r from-orange-400 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">
              Keep revenue flowing.
            </span>
          </h1>
          <p className="max-w-2xl text-lg text-white/70">
            A modular booking OS for barbershops. Built with the Next.js App Router, Tailwind, and a drop-in payment hook you can
            swap for Stripe, Square, or the PSP of your choice.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#bookings" className="btn btn-primary">
              Launch booking
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
            <a href="#workflow" className="btn btn-secondary">
              View operations
            </a>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-white/60">
            <div>
              <p className="text-3xl font-semibold text-white">180ms</p>
              <p>First load</p>
            </div>
            <div>
              <p className="text-3xl font-semibold text-white">98%</p>
              <p>CSAT post-visit</p>
            </div>
            <div>
              <p className="text-3xl font-semibold text-white">15%</p>
              <p>No-show drop</p>
            </div>
          </div>
        </div>
        <div className="relative z-10 w-full max-w-xl rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/40 backdrop-blur">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm uppercase tracking-[0.2em] text-white/50">Live Booking Feed</p>
            <span className="rounded-full bg-green-400/20 px-3 py-1 text-xs font-semibold text-green-200">Synced</span>
          </div>
          <div className="space-y-4 text-sm text-white/80">
            {[
              { name: "Noah", action: "confirmed VIP Grooming", time: "Just now" },
              { name: "Mila", action: "ran payment for Beard Detailing", time: "2m" },
              { name: "Leo", action: "rescheduled Precision Cut", time: "5m" },
            ].map((item) => (
              <div key={item.time} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <div>
                  <p className="font-semibold text-white">{item.name}</p>
                  <p className="text-white/70">{item.action}</p>
                </div>
                <span className="text-xs text-white/50">{item.time}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-xl bg-gradient-to-r from-orange-400/20 to-cyan-400/20 p-4 text-sm text-white">
            <p className="font-semibold">Drop-in payments</p>
            <p className="text-white/70">
              Replace the mock handler in <code className="text-orange-200">src/lib/payment.ts</code> with your PSP call. The booking hook will
              store the reference and update status automatically.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
