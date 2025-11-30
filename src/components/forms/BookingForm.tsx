"use client";

import { useState } from "react";
import { barbers } from "@/data/barbers";
import { services } from "@/data/services";
import type { PaymentResponse } from "@/lib/payment";

type BookingHandler = (payload: {
  serviceId: string;
  barberId: string;
  customerName: string;
  email: string;
  date: string;
  time: string;
  notes?: string;
}) => Promise<{ id: string; payment: PaymentResponse }>;

type BookingFormProps = {
  onCreate: BookingHandler;
};

export function BookingForm({ onCreate }: BookingFormProps) {
  const [serviceId, setServiceId] = useState(services[0].id);
  const [barberId, setBarberId] = useState(barbers[0].id);
  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [time, setTime] = useState("10:00");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [receipt, setReceipt] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setReceipt(null);

    const { payment, id } = await onCreate({
      serviceId,
      barberId,
      customerName,
      email,
      date,
      time,
      notes,
    });

    const service = services.find((item) => item.id === serviceId);
    const label = payment.status === "success" ? "Confirmed" : "Pending";
    setReceipt(`${label} • Booking ${id} for ${service?.name ?? "service"} (${payment.reference})`);
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="card relative space-y-4">
      <div className="badge">Book a chair</div>
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="w-full">
          <label htmlFor="service">Service</label>
          <select id="service" value={serviceId} onChange={(e) => setServiceId(e.target.value)}>
            {services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.name} • {service.duration} min • ${service.price}
              </option>
            ))}
          </select>
        </div>
        <div className="w-full">
          <label htmlFor="barber">Barber</label>
          <select id="barber" value={barberId} onChange={(e) => setBarberId(e.target.value)}>
            {barbers.map((barber) => (
              <option key={barber.id} value={barber.id}>
                {barber.name} — {barber.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name">Full name</label>
          <input
            id="name"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Jordan Rivers"
            required
          />
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="date">Date</label>
          <input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        </div>
        <div>
          <label htmlFor="time">Time</label>
          <input id="time" type="time" value={time} onChange={(e) => setTime(e.target.value)} required />
        </div>
      </div>

      <div>
        <label htmlFor="notes">Notes</label>
        <textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Skin fade with low taper" />
      </div>

      <button type="submit" className="btn btn-primary w-full" disabled={loading}>
        {loading ? "Processing payment..." : "Book & run payment"}
      </button>

      {receipt && <p className="text-sm text-moss">{receipt}</p>}
    </form>
  );
}
