const steps = [
  {
    title: "Book & pay",
    detail: "Client picks service, barber, and time. Mock payment runs instantly with a single handler.",
  },
  {
    title: "Auto confirm",
    detail: "Bookings move from pending to confirmed when the payment promise resolves successfully.",
  },
  {
    title: "Operational view",
    detail: "Today's chairflow shows confirmed, pending, and cancelled queues for quick triage.",
  },
  {
    title: "Reschedule & notify",
    detail: "Single tap reschedules keep notes intact and update status, ready for a live notifier hook.",
  },
];

export function WorkflowSection() {
  return (
    <section id="workflow" className="mx-auto mt-16 max-w-6xl px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="section-title">Workflow, modularized</h2>
          <p className="section-subtitle">Swap any layer—UI, payment, notifier—without rewriting the booking logic.</p>
        </div>
        <div className="badge">Composable</div>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {steps.map((step, idx) => (
          <div key={step.title} className="card flex items-start gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-lg font-bold text-white">
              {idx + 1}
            </div>
            <div>
              <p className="text-lg font-semibold text-white">{step.title}</p>
              <p className="text-white/70">{step.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
