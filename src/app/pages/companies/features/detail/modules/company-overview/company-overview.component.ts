import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxAvatar, TxAvatarGroup } from '@tectra-ng/ui/avatar';
import { TxButton } from '@tectra-ng/ui/button';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { TxStatTile, TxStatTiles } from '@tectra-ng/ui/stat-tiles';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { TxNumberPipe } from '@tectra-ng/utils/number';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';
import { Company } from '@moss-api/companies';
import { Contact } from '@moss-api/contacts';
import { Deal } from '@moss-api/deals';
import { COMPANY_AVATAR_LIMIT, COMPANY_MONEY_FORMAT } from '../../data/company-detail.data';

@Component({
  selector: 'moss-company-overview',
  imports: [
    RouterLink,
    TranslocoDirective,
    TxAmount,
    TxAvatar,
    TxAvatarGroup,
    TxButton,
    TxSkeleton,
    TxStatTiles,
    TxStatTile,
    TxDatePipe,
    TxNumberPipe,
    TxRelativeTimePipe,
  ],
  templateUrl: './company-overview.component.html',
  styleUrl: './company-overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompanyOverviewComponent {
  readonly company = input.required<Company>();
  readonly contacts = input<Contact[]>();
  readonly openDealsCount = input(0);
  readonly openPipeline = input(0);
  readonly nextDeal = input<Deal>();

  readonly contactsOpened = output();

  protected readonly moneyFormat = COMPANY_MONEY_FORMAT;
  protected readonly avatarLimit = COMPANY_AVATAR_LIMIT;
  protected readonly people = computed(() => this.contacts() ?? []);
}
