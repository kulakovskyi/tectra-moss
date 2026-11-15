import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxCountry } from '@tectra-ng/ui/country';
import { Company } from '@moss-api/companies';
import {
  COMPANY_INDUSTRY_ICONS,
  CompanyLogoComponent,
} from '@moss-pages/companies/shared/companies-state';

@Component({
  selector: 'moss-company-identity',
  imports: [TranslocoDirective, TxIcon, TxAvatar, TxCountry, CompanyLogoComponent],
  templateUrl: './company-identity.component.html',
  styleUrl: './company-identity.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompanyIdentityComponent {
  readonly company = input.required<Company>();

  protected readonly industryIcon = computed(() => COMPANY_INDUSTRY_ICONS[this.company().industry]);
  protected readonly host = computed(() => this.company().website.replace(/^https?:\/\//, ''));
}
