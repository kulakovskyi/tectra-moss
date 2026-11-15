import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Injector,
  computed,
  inject,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TranslocoDirective, TranslocoService, translateObjectSignal } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxIconName } from '@tectra-ng/icons';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { TxConfirmService, TxConfirmSeverity } from '@tectra-ng/ui/confirm';
import { TxDialogService } from '@tectra-ng/ui/dialog';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import {
  TxTable,
  TxTableAction,
  TxTableActions,
  TxTableActionsTemplate,
  TxTableCell,
  TxTableColumn,
  TxTableEmpty,
  TxTableLazyLoadEvent,
} from '@tectra-ng/ui/table';
import { TxTooltip } from '@tectra-ng/ui/tooltip';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { TxNumberPipe } from '@tectra-ng/utils/number';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';
import { firstValueFrom } from 'rxjs';
import { UserStatus, WorkspaceUser } from '@moss-api/users';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import { USERS_COLUMNS, USERS_INLINE_ACTIONS, USERS_PAGE_SIZES } from '../../data/users-page.data';
import { USERS_PAGE_SCOPE } from '../../data/users-page-scope.data';
import { UserRoleDialogComponent } from '../../modals/user-role-dialog/user-role-dialog.component';
import { UsersInviteDialogComponent } from '../../modals/users-invite-dialog/users-invite-dialog.component';
import { provideUsersPageScope } from '../../providers/transloco.provider';
import { UsersService } from '../../services/users.service';
import { UserRoleDialogData } from '../../types/user-role-dialog-data.interface';
import { UserIdentityComponent } from '../user-identity/user-identity.component';
import { UserRolePillComponent } from '../user-role-pill/user-role-pill.component';
import { UserStatusPillComponent } from '../user-status-pill/user-status-pill.component';
import { UsersFiltersComponent } from '../users-filters/users-filters.component';
import { UsersSkeletonComponent } from '../users-skeleton/users-skeleton.component';
import { UsersSummaryComponent } from '../users-summary/users-summary.component';

@Component({
  selector: 'moss-users-page',
  imports: [
    TranslocoDirective,
    TxEmptyState,
    TxPageHeader,
    TxButton,
    TxMessage,
    TxMessageActions,
    TxTable,
    TxTableAction,
    TxTableActions,
    TxTableActionsTemplate,
    TxTableCell,
    TxTableEmpty,
    TxTooltip,
    TxDatePipe,
    TxNumberPipe,
    TxPluralFormPipe,
    TxRelativeTimePipe,
    ErrorMessagePipe,
    UserIdentityComponent,
    UserRolePillComponent,
    UserStatusPillComponent,
    UsersFiltersComponent,
    UsersSkeletonComponent,
    UsersSummaryComponent,
  ],
  providers: [provideUsersPageScope(), UsersService],
  templateUrl: './users-page.component.html',
  styleUrl: './users-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsersPageComponent {
  private usersService = inject(UsersService);
  private txConfirmService = inject(TxConfirmService);
  private txDialogService = inject(TxDialogService);
  private translocoService = inject(TranslocoService);
  private injector = inject(Injector);
  private destroyRef = inject(DestroyRef);
  private columnHeaders = translateObjectSignal('columns', {}, USERS_PAGE_SCOPE);

  protected readonly UserStatus = UserStatus;
  protected readonly pageSizes = USERS_PAGE_SIZES;
  protected readonly inlineActions = USERS_INLINE_ACTIONS;
  protected readonly users = this.usersService.users;
  protected readonly usersPage = this.usersService.usersPage;
  protected readonly summary = this.usersService.summaryValue;
  protected readonly filters = this.usersService.filters;
  protected readonly first = this.usersService.first;
  protected readonly total = this.usersService.total;
  protected readonly busyId = this.usersService.busyId;
  protected readonly currentUserId = this.usersService.currentUserId;
  protected readonly members = computed(() => {
    const summary = this.summary();
    return summary ? summary.active + summary.invited : null;
  });
  protected readonly columns = computed<TxTableColumn[]>(() => {
    const headers = this.columnHeaders();
    return USERS_COLUMNS.map((column) => ({ ...column, header: headers?.[column.field] ?? '' }));
  });

  changePage(event: TxTableLazyLoadEvent): void {
    this.usersService.changePage(event);
  }

  resetFilters(): void {
    this.usersService.resetFilters();
  }

  reloadUsers(): void {
    this.usersService.reloadUsers();
  }

  openInviteDialog(): void {
    this.txDialogService.open(UsersInviteDialogComponent, {
      size: 'medium',
      injector: this.injector,
    });
  }

  openRoleDialog(user: WorkspaceUser): void {
    const data: UserRoleDialogData = { user };
    this.txDialogService.open(UserRoleDialogComponent, {
      data,
      size: 'small',
      injector: this.injector,
    });
  }

  resendInvite(user: WorkspaceUser): void {
    this.usersService.resendInvite(user).pipe(takeUntilDestroyed(this.destroyRef)).subscribe();
  }

  confirmCancelInvite(user: WorkspaceUser): void {
    this.confirm('confirmCancelInvite', user, 'danger', 'times', () =>
      firstValueFrom(
        this.usersService.cancelInvite(user).pipe(takeUntilDestroyed(this.destroyRef)),
      ),
    );
  }

  confirmDeactivate(user: WorkspaceUser): void {
    this.confirm('confirmDeactivate', user, 'danger', 'ban', () =>
      firstValueFrom(
        this.usersService.deactivateUser(user).pipe(takeUntilDestroyed(this.destroyRef)),
      ),
    );
  }

  confirmReactivate(user: WorkspaceUser): void {
    this.confirm('confirmReactivate', user, 'success', 'refresh', () =>
      firstValueFrom(
        this.usersService.reactivateUser(user).pipe(takeUntilDestroyed(this.destroyRef)),
      ),
    );
  }

  private confirm(
    group: string,
    user: WorkspaceUser,
    severity: TxConfirmSeverity,
    icon: TxIconName,
    accept: () => Promise<unknown>,
  ): void {
    const key = `${MossTranslationScope.UsersPage}.${group}`;
    const name = user.name ?? user.email;
    void this.txConfirmService.dialog({
      title: this.translocoService.translate(`${key}.title`, { name }),
      message: this.translocoService.translate(`${key}.message`, { name, email: user.email }),
      severity,
      icon,
      acceptIcon: icon,
      acceptLabel: this.translocoService.translate(`${key}.accept`),
      rejectLabel: this.translocoService.translate(`${key}.reject`),
      accept,
    });
  }
}
