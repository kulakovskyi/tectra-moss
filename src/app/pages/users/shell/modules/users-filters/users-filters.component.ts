import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import {
  TxFilterField,
  TxFiltersPanel,
  TxFiltersReset,
  TxHasFilterValuePipe,
} from '@tectra-ng/blocks/filters-panel';
import { TxButton } from '@tectra-ng/ui/button';
import { TxInput } from '@tectra-ng/ui/input';
import { TxLabel } from '@tectra-ng/ui/label';
import { TxMultiselect } from '@tectra-ng/ui/multiselect';
import { TxSelect } from '@tectra-ng/ui/select';
import { TxTooltip } from '@tectra-ng/ui/tooltip';
import { TxDebounceInput } from '@tectra-ng/utils/debounce-input';
import { MossRole } from '@moss-api/auth';
import { UserStatus } from '@moss-api/users';
import { USERS_ROLES, USERS_STATUSES } from '../../data/users-page.data';
import { USERS_PAGE_SCOPE } from '../../data/users-page-scope.data';
import { UsersService } from '../../services/users.service';
import { UsersFilterOption } from '../../types/users-filter-option.interface';

@Component({
  selector: 'moss-users-filters',
  imports: [
    FormsModule,
    TranslocoDirective,
    TxFiltersPanel,
    TxFilterField,
    TxFiltersReset,
    TxHasFilterValuePipe,
    TxButton,
    TxInput,
    TxLabel,
    TxMultiselect,
    TxSelect,
    TxTooltip,
    TxDebounceInput,
  ],
  templateUrl: './users-filters.component.html',
  styleUrl: './users-filters.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsersFiltersComponent {
  private usersService = inject(UsersService);
  private roleTexts = translateObjectSignal('roles', {}, USERS_PAGE_SCOPE);
  private statusTexts = translateObjectSignal('statuses', {}, USERS_PAGE_SCOPE);

  protected readonly filters = this.usersService.filters;
  protected readonly isFiltering = this.usersService.isFiltering;
  protected readonly roleOptions = computed<UsersFilterOption<MossRole>[]>(() => {
    const texts = this.roleTexts();
    return USERS_ROLES.map((role) => ({ label: texts?.[role] ?? '', value: role }));
  });
  protected readonly statusOptions = computed<UsersFilterOption<UserStatus>[]>(() => {
    const texts = this.statusTexts();
    return USERS_STATUSES.map((status) => ({ label: texts?.[status] ?? '', value: status }));
  });

  changeSearch(search: string): void {
    this.usersService.updateFilters({ search: search.trim() });
  }

  changeRole(role: MossRole[] | null): void {
    this.usersService.updateFilters({ role: role ?? [] });
  }

  changeStatus(status: UserStatus | null): void {
    this.usersService.updateFilters({ status });
  }

  resetFilters(): void {
    this.usersService.resetFilters();
  }
}
