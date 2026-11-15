import { BillingCycle, BillingPlanKey } from '@moss-api/settings';
import { BILLING_PLAN_ORDER } from '../data/settings-billing.data';
import { BillingPlanAction } from '../types/billing-plan-action.enum';

export function planAction(
  plan: BillingPlanKey,
  currentPlan: BillingPlanKey,
  cycle: BillingCycle,
  currentCycle: BillingCycle,
): BillingPlanAction {
  if (plan === currentPlan) {
    return cycle === currentCycle ? BillingPlanAction.Current : BillingPlanAction.SwitchCycle;
  }
  return BILLING_PLAN_ORDER.indexOf(plan) > BILLING_PLAN_ORDER.indexOf(currentPlan)
    ? BillingPlanAction.Upgrade
    : BillingPlanAction.Downgrade;
}
