import type { AcmeClient } from "../client.js";
import type { Subscription, Invoice } from "../types/billing.js";

export function billingOps(client: AcmeClient) {
  return {
    async getMySubscription(): Promise<Subscription> {
      return client.request<Subscription>("GET", "/billing/subscriptions/me");
    },

    async listMyInvoices(): Promise<Invoice[]> {
      return client.request<Invoice[]>("GET", "/billing/invoices");
    },
  };
}
