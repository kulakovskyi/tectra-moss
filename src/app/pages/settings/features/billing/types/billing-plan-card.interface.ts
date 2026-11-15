import { BillingPlan } from '@moss-api/settings';
import { BillingPlanAction } from './billing-plan-action.enum';

export interface BillingPlanCard {
  plan: BillingPlan;
  price: number;
  isCurrent: boolean;
  action: BillingPlanAction;
}
