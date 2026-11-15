import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import { TxColorPicker } from '@tectra-ng/ui/color-picker';
import { TxField } from '@tectra-ng/ui/field';
import { TxFieldset } from '@tectra-ng/ui/fieldset';
import { TxFileUpload, TxFileUploadSelectEvent } from '@tectra-ng/ui/file-upload';
import { TxImage } from '@tectra-ng/ui/image';
import { TxInput } from '@tectra-ng/ui/input';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxSelect } from '@tectra-ng/ui/select';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';
import { trackFormChanges } from '@tectra-ng/utils/form-changes';
import { TxScrollToInvalid } from '@tectra-ng/utils/form-validation';
import { TxValidators } from '@tectra-ng/utils/validators';
import { map } from 'rxjs';
import { WorkspaceDateFormat } from '@moss-api/settings';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { UnsavedChanges } from '@moss-pages/shared/guards';
import {
  WORKSPACE_CURRENCIES,
  WORKSPACE_DATE_FORMATS,
  WORKSPACE_LEGAL_NAME_MAX_LENGTH,
  WORKSPACE_LOGO_ACCEPT,
  WORKSPACE_LOGO_MAX_BYTES,
  WORKSPACE_LOGO_SIZE,
  WORKSPACE_NAME_MAX_LENGTH,
  WORKSPACE_TIME_ZONES,
} from '../../data/settings-workspace.data';
import { SETTINGS_WORKSPACE_SCOPE } from '../../data/settings-workspace-scope.data';
import { currencyLabel } from '../../functions/currency-label';
import { timeZoneLabel } from '../../functions/time-zone-label';
import { toWorkspaceDraft } from '../../functions/to-workspace-draft';
import { provideSettingsWorkspaceScope } from '../../providers/transloco.provider';
import { SettingsWorkspaceService } from '../../services/settings-workspace.service';
import { SettingsWorkspaceControls } from '../../types/settings-workspace.interface';
import { SettingsWorkspaceOption } from '../../types/settings-workspace-option.interface';
import { WorkspaceLetterheadComponent } from '../workspace-letterhead/workspace-letterhead.component';
import { WorkspaceSkeletonComponent } from '../workspace-skeleton/workspace-skeleton.component';

@Component({
  selector: 'moss-settings-workspace',
  imports: [
    ReactiveFormsModule,
    TranslocoDirective,
    TxPageHeader,
    TxAvatar,
    TxButton,
    TxCard,
    TxColorPicker,
    TxField,
    TxFieldset,
    TxFileUpload,
    TxImage,
    TxInput,
    TxMessage,
    TxMessageActions,
    TxSelect,
    TxRelativeTimePipe,
    TxScrollToInvalid,
    ErrorMessagePipe,
    WorkspaceLetterheadComponent,
    WorkspaceSkeletonComponent,
  ],
  providers: [provideSettingsWorkspaceScope(), SettingsWorkspaceService],
  templateUrl: './settings-workspace.component.html',
  styleUrl: './settings-workspace.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsWorkspaceComponent implements UnsavedChanges {
  private settingsWorkspaceService = inject(SettingsWorkspaceService);
  private txLocaleService = inject(TxLocaleService);
  private destroyRef = inject(DestroyRef);

  private dateFormatTexts = translateObjectSignal('dateFormats', {}, SETTINGS_WORKSPACE_SCOPE);

  protected readonly workspace = this.settingsWorkspaceService.workspace;
  protected readonly isSaving = this.settingsWorkspaceService.isSaving;
  protected readonly fieldErrors = this.settingsWorkspaceService.fieldErrors;
  protected readonly logoAccept = WORKSPACE_LOGO_ACCEPT;
  protected readonly logoMaxBytes = WORKSPACE_LOGO_MAX_BYTES;
  protected readonly logoSize = WORKSPACE_LOGO_SIZE;
  protected readonly sampleDate = new Date();

  readonly form = new FormGroup<SettingsWorkspaceControls>({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(WORKSPACE_NAME_MAX_LENGTH)],
    }),
    logo: new FormControl<string | null>(null),
    brandColor: new FormControl<string | null>(null, [Validators.required]),
    legalName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.maxLength(WORKSPACE_LEGAL_NAME_MAX_LENGTH)],
    }),
    website: new FormControl('', { nonNullable: true, validators: [TxValidators.url()] }),
    supportEmail: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    timeZone: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    currency: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    dateFormat: new FormControl(WorkspaceDateFormat.DayFirst, { nonNullable: true }),
  });

  readonly changes = trackFormChanges(this.form);

  protected readonly preview = toSignal(
    this.form.valueChanges.pipe(map(() => this.form.getRawValue())),
    { initialValue: this.form.getRawValue() },
  );

  protected readonly timeZoneOptions = computed<SettingsWorkspaceOption[]>(() => {
    const intl = this.txLocaleService.locale().intl;
    return WORKSPACE_TIME_ZONES.map((zone) => ({
      value: zone,
      label: timeZoneLabel(zone, intl, this.sampleDate),
    }));
  });

  protected readonly currencyOptions = computed<SettingsWorkspaceOption[]>(() => {
    const intl = this.txLocaleService.locale().intl;
    return WORKSPACE_CURRENCIES.map((currency) => ({
      value: currency,
      label: currencyLabel(currency, intl),
    }));
  });

  protected readonly dateFormatOptions = computed<SettingsWorkspaceOption[]>(() => {
    const texts = this.dateFormatTexts();
    return Object.values(WorkspaceDateFormat).map((format) => ({
      value: format,
      label: texts?.[WORKSPACE_DATE_FORMATS[format]] ?? format,
    }));
  });

  constructor() {
    effect(() => {
      if (this.workspace.hasValue()) {
        this.form.reset(toWorkspaceDraft(this.workspace.value()));
        this.changes.commit();
      }
    });
  }

  hasUnsavedChanges(): boolean {
    return this.changes.changed() && !this.isSaving();
  }

  reloadWorkspace(): void {
    this.settingsWorkspaceService.reloadWorkspace();
  }

  pickLogo(event: TxFileUploadSelectEvent): void {
    const file = event.files[0];
    if (!file) {
      return;
    }
    this.settingsWorkspaceService
      .readLogo(file)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((logo) => {
        this.form.controls.logo.setValue(logo);
        this.form.controls.logo.markAsDirty();
      });
  }

  removeLogo(): void {
    this.form.controls.logo.setValue(null);
    this.form.controls.logo.markAsDirty();
  }

  discardChanges(): void {
    this.changes.revert();
  }

  saveWorkspace(): void {
    const value = this.form.getRawValue();
    this.settingsWorkspaceService
      .saveWorkspace({ ...value, brandColor: value.brandColor ?? '' })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.changes.commit());
  }
}
