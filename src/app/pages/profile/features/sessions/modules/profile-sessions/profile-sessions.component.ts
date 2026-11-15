import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TranslocoDirective, TranslocoService, translateObjectSignal } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxIcon } from '@tectra-ng/icons';
import { TxButton } from '@tectra-ng/ui/button';
import { TxConfirmService } from '@tectra-ng/ui/confirm';
import { TxCountry } from '@tectra-ng/ui/country';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import {
  TxTable,
  TxTableAction,
  TxTableActions,
  TxTableActionsTemplate,
  TxTableCell,
  TxTableColumn,
} from '@tectra-ng/ui/table';
import { TxTooltip } from '@tectra-ng/ui/tooltip';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';
import { firstValueFrom } from 'rxjs';
import { AccountSession } from '@moss-api/account';
import { ProfileSectionComponent } from '@moss-pages/profile/shared/section';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import {
  PROFILE_SESSIONS_COLUMNS,
  PROFILE_SESSIONS_INLINE_ACTIONS,
} from '../../data/profile-sessions.data';
import { PROFILE_SESSIONS_SCOPE } from '../../data/profile-sessions-scope.data';
import { provideProfileSessionsScope } from '../../providers/transloco.provider';
import { ProfileSessionsService } from '../../services/profile-sessions.service';
import { SessionDeviceComponent } from '../session-device/session-device.component';
import { SessionsCurrentComponent } from '../sessions-current/sessions-current.component';
import { SessionsSkeletonComponent } from '../sessions-skeleton/sessions-skeleton.component';

@Component({
  selector: 'moss-profile-sessions',
  imports: [
    TranslocoDirective,
    TxEmptyState,
    TxPageHeader,
    TxIcon,
    TxButton,
    TxCountry,
    TxMessage,
    TxMessageActions,
    TxTable,
    TxTableAction,
    TxTableActions,
    TxTableActionsTemplate,
    TxTableCell,
    TxTooltip,
    TxRelativeTimePipe,
    ErrorMessagePipe,
    ProfileSectionComponent,
    SessionDeviceComponent,
    SessionsCurrentComponent,
    SessionsSkeletonComponent,
  ],
  providers: [provideProfileSessionsScope(), ProfileSessionsService],
  templateUrl: './profile-sessions.component.html',
  styleUrl: './profile-sessions.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfileSessionsComponent {
  private profileSessionsService = inject(ProfileSessionsService);
  private txConfirmService = inject(TxConfirmService);
  private translocoService = inject(TranslocoService);
  private destroyRef = inject(DestroyRef);
  private columnHeaders = translateObjectSignal('columns', {}, PROFILE_SESSIONS_SCOPE);

  protected readonly inlineActions = PROFILE_SESSIONS_INLINE_ACTIONS;
  protected readonly sessions = this.profileSessionsService.sessions;
  protected readonly sessionsList = this.profileSessionsService.sessionsList;
  protected readonly currentSession = this.profileSessionsService.currentSession;
  protected readonly otherSessionsCount = this.profileSessionsService.otherSessionsCount;
  protected readonly signingOutId = this.profileSessionsService.signingOutId;
  protected readonly isSigningOutOthers = this.profileSessionsService.isSigningOutOthers;
  protected readonly columns = computed<TxTableColumn[]>(() => {
    const headers = this.columnHeaders();
    return PROFILE_SESSIONS_COLUMNS.map((column) => ({
      ...column,
      header: headers?.[column.field] ?? '',
    }));
  });

  reloadSessions(): void {
    this.profileSessionsService.reloadSessions();
  }

  confirmSignOut(session: AccountSession): void {
    const key = `${MossTranslationScope.ProfileSessions}.confirmSignOut`;
    void this.txConfirmService.dialog({
      title: this.translocoService.translate(`${key}.title`, { device: session.deviceName }),
      message: this.translocoService.translate(`${key}.message`, {
        city: session.city,
        browser: session.browser,
      }),
      severity: 'danger',
      icon: 'sign-out',
      acceptIcon: 'sign-out',
      acceptLabel: this.translocoService.translate(`${key}.accept`),
      rejectLabel: this.translocoService.translate(`${key}.reject`),
      accept: () =>
        firstValueFrom(
          this.profileSessionsService
            .signOutSession(session.id)
            .pipe(takeUntilDestroyed(this.destroyRef)),
        ),
    });
  }

  confirmSignOutOthers(): void {
    const key = `${MossTranslationScope.ProfileSessions}.confirmSignOutOthers`;
    void this.txConfirmService.dialog({
      title: this.translocoService.translate(`${key}.title`),
      message: this.translocoService.translate(`${key}.message`),
      severity: 'danger',
      icon: 'sign-out',
      acceptIcon: 'sign-out',
      acceptLabel: this.translocoService.translate(`${key}.accept`),
      rejectLabel: this.translocoService.translate(`${key}.reject`),
      accept: () =>
        firstValueFrom(
          this.profileSessionsService
            .signOutOtherSessions()
            .pipe(takeUntilDestroyed(this.destroyRef)),
        ),
    });
  }
}
