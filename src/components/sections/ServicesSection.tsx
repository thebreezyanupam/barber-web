import { services } from "@/data/services";

export function ServicesSection() {
  return (
    <section id="services" className="mx-auto mt-6 max-w-6xl px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="section-title">Services engineered for retention</h2>
          <p className="section-subtitle">Curated menu with durations, pricing, and tags for quick upsell flows.</p>
        </div>
        <div className="badge">Live pricing</div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {services.map((service) => (
          <div key={service.id} className="card flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xl font-semibold text-white">{service.name}</p>
                <p className="text-white/60">{service.duration} min</p>
              </div>
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white">${service.price}</span>
            </div>
            <p className="text-white/70">{service.description}</p>
            <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.08em] text-white/70">
              {service.tags?.map((tag) => (
                <span key={tag} className="rounded-full bg-white/5 px-3 py-1">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
