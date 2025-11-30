"use client";

import { useBookings } from "@/hooks/useBookings";
import { services } from "@/data/services";
import { barbers } from "@/data/barbers";
import { BookingForm } from "@/components/forms/BookingForm";

export function BookingSection() {
  const { bookings, stats, pending, upcoming, cancelled, reschedule, cancel, createBooking } = useBookings();

  function describeBooking(bookingId: string) {
    const booking = bookings.find((item) => item.id === bookingId);
    if (!booking) return "";
    const service = services.find((service) => service.id === booking.serviceId)?.name ?? "Service";
    const artist = barbers.find((barber) => barber.id === booking.barberId)?.name ?? "Artist";
    return `${service} • ${artist}`;
  }

  return (
    <section id="bookings" className="mx-auto mt-14 max-w-6xl px-6">
      <div className="grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="card space-y-4">
            <div className="badge">Operational pulse</div>
            <h3 className="text-2xl font-semibold text-white">Bookings dashboard</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <Stat label="Total" value={stats.total.toString()} />
              <Stat label="Confirmed" value={stats.confirmed.toString()} />
              <Stat label="Pending" value={stats.pending.toString()} />
              <Stat label="Forecast" value={`$${stats.revenue}`} />
            </div>
          </div>
          <div className="mt-4 card space-y-2 text-sm text-white/80">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-white">Today's chairflow</p>
              <span className="text-xs text-white/60">{new Date().toDateString()}</span>
            </div>
            <List title="Confirmed" items={upcoming.map((b) => describeBooking(b.id))} />
            <List title="Pending" items={pending.map((b) => describeBooking(b.id))} tone="warning" />
            <List title="Cancelled" items={cancelled.map((b) => describeBooking(b.id))} tone="muted" />
          </div>
        </div>
        <div className="lg:col-span-3 space-y-4">
          <BookingForm onCreate={createBooking} />
          <div className="card">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold text-white">Manage bookings</h3>
                <p className="text-sm text-white/70">Reschedule or cancel with one tap.</p>
              </div>
              <span className="badge">Live</span>
            </div>
            <div className="space-y-3">
              {bookings.map((booking) => {
                const service = services.find((s) => s.id === booking.serviceId);
                const barber = barbers.find((b) => b.id === booking.barberId);
                return (
                  <div key={booking.id} className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-white/80">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="font-semibold text-white">{booking.customerName}</p>
                        <p className="text-white/60">{service?.name} • {barber?.name}</p>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="rounded-full border border-white/10 px-3 py-1 uppercase tracking-[0.1em] text-white/70">{booking.status}</span>
                        {booking.payment && (
                          <span className="rounded-full bg-green-400/10 px-3 py-1 text-green-200">
                            {booking.payment.reference}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-white/60">
                      <span>{booking.date} at {booking.time}</span>
                      {booking.notes && <span className="rounded-full bg-white/10 px-3 py-1">{booking.notes}</span>}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-3 text-xs">
                      <button
                        className="rounded-full border border-white/10 px-3 py-1 text-white/80 hover:border-accent hover:text-accent"
                        onClick={() => reschedule(booking.id, booking.date, booking.time)}
                      >
                        Mark confirmed
                      </button>
                      <button
                        className="rounded-full border border-red-400/30 px-3 py-1 text-red-200 hover:bg-red-400/10"
                        onClick={() => cancel(booking.id)}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white/5 p-3 text-white">
      <p className="text-2xl font-semibold">{value}</p>
      <p className="text-xs uppercase tracking-[0.12em] text-white/60">{label}</p>
    </div>
  );
}

function List({ title, items, tone = "default" }: { title: string; items: string[]; tone?: "warning" | "muted" | "default" }) {
  const toneClass = tone === "warning" ? "text-yellow-200" : tone === "muted" ? "text-white/40" : "text-white";
  return (
    <div>
      <p className={`text-sm font-semibold ${toneClass}`}>{title}</p>
      <div className="mt-2 flex flex-col gap-2 text-xs text-white/70">
        {items.length === 0 && <span className="text-white/40">Nothing yet</span>}
        {items.map((item) => (
          <span key={item} className="rounded-full bg-white/5 px-3 py-2">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
