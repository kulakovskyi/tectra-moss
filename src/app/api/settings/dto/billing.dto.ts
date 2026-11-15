import { ListQuery } from '@moss-api/shared/http';
import { BillingCycle } from './billing-cycle.enum';
import { BillingInvoiceStatus } from './billing-invoice-status.enum';
import { BillingPlanKey } from './billing-plan-key.enum';
import { PaymentCardBrand } from './payment-card-brand.enum';

export interface BillingPlan {
  key: BillingPlanKey;
  priceMonthly: number;
  priceYearly: number;
  seats: number;
  contacts: number;
  storageGb: number;
  apiCalls: number;
}

export interface BillingMeter {
  used: number;
  limit: number;
}

export interface BillingUsage {
  seats: BillingMeter;
  contacts: BillingMeter;
  storageGb: BillingMeter;
  apiCalls: BillingMeter;
}

export interface BillingPaymentMethod {
  brand: PaymentCardBrand;
  last4: string;
  expMonth: number;
  expYear: number;
  holder: string;
}

export interface BillingOverview {
  plan: BillingPlanKey;
  cycle: BillingCycle;
  renewsAt: string;
  currency: string;
  plans: BillingPlan[];
  usage: BillingUsage;
  paymentMethod: BillingPaymentMethod;
}

export interface BillingPlanChange {
  plan: BillingPlanKey;
  cycle: BillingCycle;
}

export interface BillingInvoice {
  id: string;
  number: string;
  issuedAt: string;
  plan: BillingPlanKey;
  amount: number;
  currency: string;
  status: BillingInvoiceStatus;
}

export type BillingInvoicesQuery = ListQuery;
