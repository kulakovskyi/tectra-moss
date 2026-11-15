import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, FormRecord, ReactiveFormsModule } from '@angular/forms';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { trackFormChanges } from '@tectra-ng/utils/form-changes';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';
import { map } from 'rxjs';
import { NotificationChannel, NotificationEvent, NotificationRule } from '@moss-api/settings';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { UnsavedChanges } from '@moss-pages/shared/guards';
import { NOTIFICATION_CHANNELS } from '../../data/settings-notifications.data';
import { provideSettingsNotificationsScope } from '../../providers/transloco.provider';
import { SettingsNotificationsService } from '../../services/settings-notifications.service';
import { NotificationChannelToggle } from '../../types/notification-channel-toggle.interface';
import { NotificationRuleControls } from '../../types/notification-rule-controls.interface';
import { NotificationsMatrixComponent } from '../notifications-matrix/notifications-matrix.component';
import { NotificationsSkeletonComponent } from '../notifications-skeleton/notifications-skeleton.component';

@Component({
  selector: 'moss-settings-notifications',
  imports: [
    ReactiveFormsModule,
    TranslocoDirective,
    TxEmptyState,
    TxPageHeader,
    TxButton,
    TxCard,
    TxMessage,
    TxMessageActions,
    TxRelativeTimePipe,
    ErrorMessagePipe,
    NotificationsMatrixComponent,
    NotificationsSkeletonComponent,
  ],
  providers: [provideSettingsNotificationsScope(), SettingsNotificationsService],
  templateUrl: './settings-notifications.component.html',
  styleUrl: './settings-notifications.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsNotificationsComponent implements UnsavedChanges {
  private settingsNotificationsService = inject(SettingsNotificationsService);
  private destroyRef = inject(DestroyRef);

  protected readonly preferences = this.settingsNotificationsService.preferences;
  protected readonly isSaving = this.settingsNotificationsService.isSaving;

  readonly form = new FormRecord<FormGroup<NotificationRuleControls>>({});
  readonly changes = trackFormChanges(this.form);

  private readonly formValue = toSignal(
    this.form.valueChanges.pipe(map(() => this.form.getRawValue())),
    { initialValue: this.form.getRawValue() },
  );

  protected readonly events = computed<NotificationEvent[]>(() =>
    this.preferences.hasValue() ? this.preferences.value().rules.map((rule) => rule.event) : [],
  );
  protected readonly isEmpty = computed(
    () => this.preferences.hasValue() && !this.preferences.value().rules.length,
  );
  protected readonly channelState = computed<Record<NotificationChannel, boolean>>(() => {
    const rows = Object.values(this.formValue());
    return {
      [NotificationChannel.Email]: rows.length > 0 && rows.every((row) => row.email),
      [NotificationChannel.InApp]: rows.length > 0 && rows.every((row) => row.inApp),
      [NotificationChannel.Push]: rows.length > 0 && rows.every((row) => row.push),
    };
  });
  protected readonly enabledCount = computed(
    () =>
      Object.values(this.formValue()).flatMap((row) =>
        NOTIFICATION_CHANNELS.filter((channel) => row[channel]),
      ).length,
  );
  protected readonly totalCount = computed(
    () => this.events().length * NOTIFICATION_CHANNELS.length,
  );

  constructor() {
    effect(() => {
      if (this.preferences.hasValue()) {
        this.fillForm(this.preferences.value().rules);
      }
    });
  }

  hasUnsavedChanges(): boolean {
    return this.changes.changed() && !this.isSaving();
  }

  reloadPreferences(): void {
    this.settingsNotificationsService.reloadPreferences();
  }

  toggleChannel(toggle: NotificationChannelToggle): void {
    Object.values(this.form.controls).forEach((group) =>
      group.controls[toggle.channel].setValue(toggle.enabled),
    );
    this.form.markAsDirty();
  }

  discardChanges(): void {
    this.changes.revert();
  }

  savePreferences(): void {
    const value = this.form.getRawValue();
    const rules: NotificationRule[] = this.events().map((event) => ({ event, ...value[event] }));
    this.settingsNotificationsService
      .savePreferences(rules)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.changes.commit());
  }

  private fillForm(rules: NotificationRule[]): void {
    Object.keys(this.form.controls).forEach((name) =>
      this.form.removeControl(name, { emitEvent: false }),
    );
    rules.forEach((rule) =>
      this.form.addControl(
        rule.event,
        new FormGroup<NotificationRuleControls>({
          email: new FormControl(rule.email, { nonNullable: true }),
          inApp: new FormControl(rule.inApp, { nonNullable: true }),
          push: new FormControl(rule.push, { nonNullable: true }),
        }),
        { emitEvent: false },
      ),
    );
    this.form.updateValueAndValidity();
    this.changes.commit();
  }
}
