import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxCountry } from '@tectra-ng/ui/country';
import { TxHighlightText } from '@tectra-ng/ui/highlight-text';
import { TxNumberPipe } from '@tectra-ng/utils/number';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';
import { Company } from '@moss-api/companies';
import {
  COMPANY_INDUSTRY_ICONS,
  CompanyLogoComponent,
} from '@moss-pages/companies/shared/companies-state';

@Component({
  selector: 'moss-company-card',
  imports: [
    RouterLink,
    TranslocoDirective,
    TxIcon,
    TxAvatar,
    TxCountry,
    TxHighlightText,
    TxNumberPipe,
    TxPluralFormPipe,
    CompanyLogoComponent,
  ],
  templateUrl: './company-card.component.html',
  styleUrl: './company-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompanyCardComponent {
  readonly company = input.required<Company>();
  readonly search = input('');

  protected readonly industryIcon = computed(() => COMPANY_INDUSTRY_ICONS[this.company().industry]);
}
