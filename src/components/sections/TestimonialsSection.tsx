import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="mx-auto mt-16 max-w-6xl px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="section-title">Loved by fast-moving teams</h2>
          <p className="section-subtitle">Keep creative clients loyal with receipts, reminders, and repeatable looks.</p>
        </div>
        <div className="badge">Social proof</div>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <div key={testimonial.name} className="card space-y-4">
            <p className="text-white/80">“{testimonial.quote}”</p>
            <div>
              <p className="text-sm font-semibold text-white">{testimonial.name}</p>
              <p className="text-xs uppercase tracking-[0.1em] text-white/50">{testimonial.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
