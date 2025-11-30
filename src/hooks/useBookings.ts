"use client";

import { useMemo, useState } from "react";
import { processPayment, type PaymentResponse } from "@/lib/payment";
import { services } from "@/data/services";

export type BookingStatus = "confirmed" | "pending" | "cancelled";

export type Booking = {
  id: string;
  customerName: string;
  email: string;
  serviceId: string;
  barberId: string;
  date: string;
  time: string;
  notes?: string;
  status: BookingStatus;
  price: number;
  payment?: PaymentResponse;
  createdAt: string;
};

type NewBooking = Omit<Booking, "id" | "status" | "payment" | "createdAt" | "price">;

const now = new Date();
const todayISO = now.toISOString().split("T")[0];

function pickPrice(serviceId: string) {
  return services.find((service) => service.id === serviceId)?.price ?? 0;
}

export function useBookings() {
  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: "bk-001",
      customerName: "Jordan Rivers",
      email: "jordan@lumia.studio",
      serviceId: "signature-package",
      barberId: "noah",
      date: todayISO,
      time: "12:30",
      notes: "Need product list for curls",
      status: "confirmed",
      price: pickPrice("signature-package"),
      payment: {
        status: "success",
        reference: "AUTH-DEMO1",
        providerHint: "Imported booking",
      },
      createdAt: new Date().toISOString(),
    },
    {
      id: "bk-002",
      customerName: "Aria Flores",
      email: "aria@flora.dev",
      serviceId: "beard-detailing",
      barberId: "mila",
      date: todayISO,
      time: "15:15",
      notes: "Tidy before conference",
      status: "pending",
      price: pickPrice("beard-detailing"),
      createdAt: new Date().toISOString(),
    },
  ]);

  const pending = bookings.filter((b) => b.status === "pending");
  const upcoming = bookings.filter((b) => b.status === "confirmed");
  const cancelled = bookings.filter((b) => b.status === "cancelled");

  const stats = useMemo(
    () => ({
      total: bookings.length,
      confirmed: upcoming.length,
      pending: pending.length,
      revenue: bookings.reduce((sum, booking) => (booking.status === "confirmed" ? sum + booking.price : sum), 0),
    }),
    [bookings, pending.length, upcoming.length],
  );

  async function createBooking(payload: NewBooking) {
    const price = pickPrice(payload.serviceId);
    const id = crypto.randomUUID();

    const baseBooking: Booking = {
      ...payload,
      id,
      status: "pending",
      price,
      createdAt: new Date().toISOString(),
    };

    setBookings((prev) => [baseBooking, ...prev]);

    const payment = await processPayment({
      amount: price,
      customerName: payload.customerName,
      serviceId: payload.serviceId,
      bookingId: id,
      email: payload.email,
    });

    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === id
          ? {
              ...booking,
              status: payment.status === "success" ? "confirmed" : "pending",
              payment,
            }
          : booking,
      ),
    );

    return { id, payment };
  }

  function reschedule(id: string, date: string, time: string) {
    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === id ? { ...booking, date, time, status: "confirmed" } : booking,
      ),
    );
  }

  function cancel(id: string) {
    setBookings((prev) => prev.map((booking) => (booking.id === id ? { ...booking, status: "cancelled" } : booking)));
  }

  return {
    bookings,
    pending,
    upcoming,
    cancelled,
    stats,
    createBooking,
    reschedule,
    cancel,
  };
}
