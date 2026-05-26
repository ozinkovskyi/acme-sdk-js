export type Plan = "free" | "starter" | "pro" | "enterprise";
export type SubscriptionStatus = "active" | "past_due" | "canceled";
export type InvoiceStatus = "draft" | "open" | "paid" | "void";

export interface Subscription {
  id: string;
  plan: Plan;
  status: SubscriptionStatus;
  currentPeriodEnd: string;
}

export interface Invoice {
  id: string;
  amountDue: number;
  currency: string;
  status: InvoiceStatus;
  dueDate: string;
}
