import { Injectable, computed, inject, linkedSignal, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { TranslocoService, translateObjectSignal, translateSignal } from '@jsverse/transloco';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { pageToFirst } from '@tectra-ng/ui/paginator';
import { TxTableLazyLoadEvent } from '@tectra-ng/ui/table';
import { TxToastService } from '@tectra-ng/ui/toast';
import { isSameValue, txFilterState } from '@tectra-ng/utils/filter-state';
import { pluralForm } from '@tectra-ng/utils/plural';
import { EMPTY, Observable, catchError, finalize, map, tap } from 'rxjs';
import { MossRole } from '@moss-api/auth';
import { isApiError, toListQuery } from '@moss-api/shared/http';
import { UsersApiService, UsersInvite, WorkspaceUser } from '@moss-api/users';
import { MossSessionService } from '@moss-pages/shared/auth';
import { ApiErrorsService } from '@moss-pages/shared/errors';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import { USERS_INITIAL_FILTERS } from '../data/users-page.data';
import { USERS_PAGE_SCOPE } from '../data/users-page-scope.data';
import { UsersFiltersPatch } from '../types/users-filters-patch.type';
import { UsersLoad } from '../types/users-load.interface';

@Injectable()
export class UsersService {
  private usersApiService = inject(UsersApiService);
  private apiErrorsService = inject(ApiErrorsService);
  private mossSessionService = inject(MossSessionService);
  private toastService = inject(TxToastService);
  private translocoService = inject(TranslocoService);
  private txLocaleService = inject(TxLocaleService);

  private roleChangedToast = translateSignal('toasts.roleChanged', {}, USERS_PAGE_SCOPE);
  private deactivatedToast = translateSignal('toasts.deactivated', {}, USERS_PAGE_SCOPE);
  private reactivatedToast = translateSignal('toasts.reactivated', {}, USERS_PAGE_SCOPE);
  private inviteResentToast = translateSignal('toasts.inviteResent', {}, USERS_PAGE_SCOPE);
  private inviteCancelledToast = translateSignal('toasts.inviteCancelled', {}, USERS_PAGE_SCOPE);
  private ruleTexts = translateObjectSignal('serverErrors', {}, USERS_PAGE_SCOPE);

  readonly filters = txFilterState({
    key: 'moss.users.filters',
    initial: USERS_INITIAL_FILTERS,
    url: true,
  });

  readonly users = rxResource({
    params: () => this.filters.value(),
    stream: ({ params }) =>
      this.usersApiService
        .listUsers(params)
        .pipe(map((page): UsersLoad => ({ query: params, page }))),
  });

  readonly summary = rxResource({
    stream: () => this.usersApiService.getUsersSummary(),
  });

  private readonly lastLoad = linkedSignal<UsersLoad | undefined, UsersLoad | undefined>({
    source: () => (this.users.hasValue() ? this.users.value() : undefined),
    computation: (next, previous) => next ?? previous?.value,
  });

  readonly usersPage = computed(() => this.lastLoad()?.page);
  readonly total = computed(() => this.usersPage()?.total ?? 0);
  readonly first = computed(() =>
    pageToFirst(this.filters.value().page - 1, this.filters.value().limit),
  );
  readonly isFiltering = computed(() => {
    const loaded = this.lastLoad()?.query;
    const current = this.filters.value();
    return (
      this.users.isLoading() &&
      (!loaded ||
        !isSameValue(
          { search: loaded.search, role: loaded.role, status: loaded.status },
          { search: current.search, role: current.role, status: current.status },
        ))
    );
  });
  readonly summaryValue = computed(() => (this.summary.hasValue() ? this.summary.value() : null));
  readonly currentUserId = computed(() => this.mossSessionService.user()?.id ?? null);
  readonly busyId = signal<string | null>(null);
  readonly isInviting = signal(false);
  readonly isChangingRole = signal(false);
  readonly inviteErrors = signal<Record<string, string>>({});
  readonly roleError = signal<string | null>(null);

  updateFilters(patch: UsersFiltersPatch): void {
    this.filters.patch({ ...patch, page: 1 });
  }

  changePage(event: TxTableLazyLoadEvent): void {
    this.filters.patch(toListQuery(event));
  }

  resetFilters(): void {
    this.filters.reset();
  }

  reloadUsers(): void {
    this.users.reload();
    this.summary.reload();
  }

  clearInviteErrors(): void {
    this.inviteErrors.set({});
  }

  clearRoleError(): void {
    this.roleError.set(null);
  }

  inviteUsers(invite: UsersInvite): Observable<WorkspaceUser[]> {
    this.isInviting.set(true);
    this.inviteErrors.set({});
    return this.usersApiService.inviteUsers(invite).pipe(
      tap((users) => {
        const count = users.length;
        const form = pluralForm(count, this.txLocaleService.locale().intl);
        this.toastService.success(
          this.translocoService.translate(
            `${MossTranslationScope.UsersPage}.toasts.invited.${form}`,
            {
              count,
            },
          ),
        );
        this.reloadUsers();
      }),
      catchError((error: unknown) => {
        if (isApiError(error) && error.status === 422) {
          this.inviteErrors.set(error.fieldErrors);
        } else {
          this.apiErrorsService.toast(error);
        }
        return EMPTY;
      }),
      finalize(() => this.isInviting.set(false)),
    );
  }

  changeUserRole(user: WorkspaceUser, role: MossRole): Observable<WorkspaceUser> {
    this.isChangingRole.set(true);
    this.roleError.set(null);
    return this.usersApiService.changeUserRole(user.id, { role }).pipe(
      tap(() => {
        this.toastService.success(this.roleChangedToast());
        this.reloadUsers();
      }),
      catchError((error: unknown) => {
        const rule = isApiError(error) ? error.fieldErrors['role'] : undefined;
        if (rule) {
          this.roleError.set(rule);
        } else {
          this.apiErrorsService.toast(error);
        }
        return EMPTY;
      }),
      finalize(() => this.isChangingRole.set(false)),
    );
  }

  resendInvite(user: WorkspaceUser): Observable<WorkspaceUser> {
    return this.runRowAction(user, this.usersApiService.resendInvite(user.id), () =>
      this.inviteResentToast(),
    );
  }

  cancelInvite(user: WorkspaceUser): Observable<void> {
    return this.runRowAction(user, this.usersApiService.cancelInvite(user.id), () =>
      this.inviteCancelledToast(),
    );
  }

  deactivateUser(user: WorkspaceUser): Observable<WorkspaceUser> {
    return this.runRowAction(user, this.usersApiService.deactivateUser(user.id), () =>
      this.deactivatedToast(),
    );
  }

  reactivateUser(user: WorkspaceUser): Observable<WorkspaceUser> {
    return this.runRowAction(user, this.usersApiService.reactivateUser(user.id), () =>
      this.reactivatedToast(),
    );
  }

  private runRowAction<T>(
    user: WorkspaceUser,
    request: Observable<T>,
    toast: () => string,
  ): Observable<T> {
    this.busyId.set(user.id);
    return request.pipe(
      tap(() => {
        this.toastService.success(toast());
        this.reloadUsers();
      }),
      catchError((error: unknown) => {
        const rule = isApiError(error) ? Object.values(error.fieldErrors)[0] : undefined;
        const text = rule ? this.ruleTexts()?.[rule] : undefined;
        if (text) {
          this.toastService.error(text);
        } else {
          this.apiErrorsService.toast(error);
        }
        return EMPTY;
      }),
      finalize(() => this.busyId.set(null)),
    );
  }
}
