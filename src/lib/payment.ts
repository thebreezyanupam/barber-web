export type PaymentPayload = {
  amount: number;
  customerName: string;
  serviceId: string;
  bookingId: string;
  email: string;
};

export type PaymentResponse = {
  status: "success" | "failed";
  reference: string;
  providerHint?: string;
};

/**
 * This is a dummy payment handler used for demos.
 * To go live, swap the body of `processPayment` with your provider SDK
 * (Stripe, Square, etc.) and return a { status, reference } object.
 */
export async function processPayment(payload: PaymentPayload): Promise<PaymentResponse> {
  await new Promise((resolve) => setTimeout(resolve, 750));

  const mockAuthorized = payload.amount > 0 && payload.customerName.length > 2;

  return mockAuthorized
    ? {
        status: "success",
        reference: `AUTH-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
        providerHint: "Swap this mock with your PSP call and pass the reference to the booking record.",
      }
    : {
        status: "failed",
        reference: "DECLINED",
        providerHint: "Payment validation failed. Ensure payload mapping is correct for your PSP.",
      };
}
