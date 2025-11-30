export function CTASection() {
  return (
    <section className="mx-auto mt-16 max-w-5xl px-6">
      <div className="card relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-cyan-400/10 to-indigo-400/10" aria-hidden />
        <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="badge">Launch ready</p>
            <h3 className="mt-3 text-2xl font-semibold text-white">Swap the mock payment call with your provider and go live.</h3>
            <p className="text-white/70">The booking hook already awaits a PSP response and updates booking states and references.</p>
          </div>
          <a href="#bookings" className="btn btn-primary">
            Start booking
          </a>
        </div>
      </div>
    </section>
  );
}
