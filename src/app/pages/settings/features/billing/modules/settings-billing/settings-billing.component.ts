import { TxSelectButton } from '@tectra-ng/ui/select-button';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TranslocoDirective, TranslocoService, translateObjectSignal } from '@jsverse/transloco';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { TxButton } from '@tectra-ng/ui/button';
import { TxConfirmService } from '@tectra-ng/ui/confirm';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxTableLazyLoadEvent } from '@tectra-ng/ui/table';
import { TxTabItem } from '@tectra-ng/ui/tabs';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { firstValueFrom } from 'rxjs';
import { BillingCycle } from '@moss-api/settings';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import {
  BILLING_METER_KEYS,
  BILLING_PERCENT,
  BILLING_PLAN_ORDER,
} from '../../data/settings-billing.data';
import { SETTINGS_BILLING_SCOPE } from '../../data/settings-billing-scope.data';
import { meterSeverity } from '../../functions/meter-severity';
import { planAction } from '../../functions/plan-action';
import { provideSettingsBillingScope } from '../../providers/transloco.provider';
import { SettingsBillingService } from '../../services/settings-billing.service';
import { BillingMeterRow } from '../../types/billing-meter-row.interface';
import { BillingPlanCard } from '../../types/billing-plan-card.interface';
import { BillingInvoicesComponent } from '../billing-invoices/billing-invoices.component';
import { BillingPaymentComponent } from '../billing-payment/billing-payment.component';
import { BillingPlansComponent } from '../billing-plans/billing-plans.component';
import { BillingSkeletonComponent } from '../billing-skeleton/billing-skeleton.component';
import { BillingUsageComponent } from '../billing-usage/billing-usage.component';

@Component({
  selector: 'moss-settings-billing',
  imports: [
    TxSelectButton,
    TranslocoDirective,
    TxPageHeader,
    TxButton,
    TxMessage,
    TxMessageActions,
    TxDatePipe,
    ErrorMessagePipe,
    BillingInvoicesComponent,
    BillingPaymentComponent,
    BillingPlansComponent,
    BillingSkeletonComponent,
    BillingUsageComponent,
  ],
  providers: [provideSettingsBillingScope(), SettingsBillingService],
  templateUrl: './settings-billing.component.html',
  styleUrl: './settings-billing.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsBillingComponent {
  private settingsBillingService = inject(SettingsBillingService);
  private txConfirmService = inject(TxConfirmService);
  private translocoService = inject(TranslocoService);
  private txLocaleService = inject(TxLocaleService);

  private cycleTexts = translateObjectSignal('cycles', {}, SETTINGS_BILLING_SCOPE);

  protected readonly billing = this.settingsBillingService.billing;
  protected readonly invoices = this.settingsBillingService.invoices;
  protected readonly invoicesPage = this.settingsBillingService.invoicesPage;
  protected readonly overview = computed(() =>
    this.billing.hasValue() ? this.billing.value() : undefined,
  );
  protected readonly filters = this.settingsBillingService.filters;
  protected readonly invoicesQuery = this.settingsBillingService.invoicesQuery;
  protected readonly invoicesFirst = this.settingsBillingService.invoicesFirst;
  protected readonly isChangingPlan = this.settingsBillingService.isChangingPlan;
  protected readonly exportInvoices = () => this.settingsBillingService.exportInvoices();

  protected readonly cycleTabs = computed<TxTabItem[]>(() => {
    const texts = this.cycleTexts();
    return Object.values(BillingCycle).map((cycle) => ({
      value: cycle,
      label: texts?.[cycle] ?? cycle,
    }));
  });

  protected readonly planCards = computed<BillingPlanCard[]>(() => {
    const billing = this.overview();
    if (!billing) {
      return [];
    }
    const cycle = this.filters.value().cycle;
    return BILLING_PLAN_ORDER.flatMap((key) => {
      const plan = billing.plans.find((item) => item.key === key);
      return plan
        ? [
            {
              plan,
              price: cycle === BillingCycle.Yearly ? plan.priceYearly : plan.priceMonthly,
              isCurrent: plan.key === billing.plan,
              action: planAction(plan.key, billing.plan, cycle, billing.cycle),
            },
          ]
        : [];
    });
  });

  protected readonly nextCharge = computed(() => {
    const billing = this.overview();
    const plan = billing?.plans.find((item) => item.key === billing.plan);
    if (!billing || !plan) {
      return 0;
    }
    return billing.cycle === BillingCycle.Yearly ? plan.priceYearly : plan.priceMonthly;
  });

  protected readonly meters = computed<BillingMeterRow[]>(() => {
    const usage = this.overview()?.usage;
    if (!usage) {
      return [];
    }
    return BILLING_METER_KEYS.map((key) => ({
      key,
      used: usage[key].used,
      limit: usage[key].limit,
      severity: meterSeverity(usage[key].used, usage[key].limit),
    }));
  });

  protected readonly apiCallsPercent = computed(() => {
    const apiCalls = this.overview()?.usage.apiCalls;
    return apiCalls?.limit ? Math.round((apiCalls.used / apiCalls.limit) * BILLING_PERCENT) : 0;
  });

  changeCycle(value: unknown): void {
    const cycle = Object.values(BillingCycle).find((item) => item === value);
    if (cycle) {
      this.settingsBillingService.changeCycle(cycle);
    }
  }

  changeInvoicesPage(event: TxTableLazyLoadEvent): void {
    this.settingsBillingService.changeInvoicesPage(event);
  }

  reloadBilling(): void {
    this.settingsBillingService.reloadBilling();
  }

  reloadInvoices(): void {
    this.settingsBillingService.reloadInvoices();
  }

  confirmPlanChange(card: BillingPlanCard): void {
    const billing = this.overview();
    if (!billing) {
      return;
    }
    const cycle = this.filters.value().cycle;
    const key = `${MossTranslationScope.SettingsBilling}.confirmChange`;
    const plan = this.translocoService.translate(
      `${MossTranslationScope.SettingsBilling}.plans.${card.plan.key}.name`,
    );
    const price = this.txLocaleService.formatNumber(card.price, {
      style: 'currency',
      currency: billing.currency,
      maximumFractionDigits: 0,
    });
    void this.txConfirmService.dialog({
      title: this.translocoService.translate(`${key}.title.${card.action}`, { plan }),
      message: this.translocoService.translate(`${key}.message.${cycle}`, { plan, price }),
      severity: 'warn',
      icon: 'credit-card',
      acceptLabel: this.translocoService.translate(`${key}.accept`),
      rejectLabel: this.translocoService.translate(`${key}.reject`),
      accept: () =>
        firstValueFrom(this.settingsBillingService.changePlan({ plan: card.plan.key, cycle })),
    });
  }
}
