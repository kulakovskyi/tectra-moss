import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxButton } from '@tectra-ng/ui/button';
import {
  TxDialogClose,
  TxDialogContent,
  TxDialogFooter,
  TxDialogHeader,
} from '@tectra-ng/ui/dialog';
import { TxField } from '@tectra-ng/ui/field';
import { TxIconField, TxInputCopy } from '@tectra-ng/ui/icon-field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxMessage } from '@tectra-ng/ui/message';
import { TxMultiselect } from '@tectra-ng/ui/multiselect';
import { TxSelect } from '@tectra-ng/ui/select';
import { TxScrollToInvalid } from '@tectra-ng/utils/form-validation';
import { ApiKeyExpiry, ApiKeyScope, CreatedApiKey } from '@moss-api/api-keys';
import {
  API_KEY_EXPIRIES,
  API_KEY_NAME_MAX_LENGTH,
  API_KEY_SCOPES,
} from '../../data/developers.data';
import { DEVELOPERS_SCOPE } from '../../data/developers-scope.data';
import { provideDevelopersPageScope } from '../../providers/transloco.provider';
import { DevelopersService } from '../../services/developers.service';
import { ApiKeyFormControls } from '../../types/api-key-form.interface';
import { DevelopersOption } from '../../types/developers-option.interface';

@Component({
  selector: 'moss-api-key-dialog',
  imports: [
    ReactiveFormsModule,
    TranslocoDirective,
    TxButton,
    TxDialogClose,
    TxDialogContent,
    TxDialogFooter,
    TxDialogHeader,
    TxField,
    TxIconField,
    TxInputCopy,
    TxInput,
    TxMessage,
    TxMultiselect,
    TxSelect,
    TxScrollToInvalid,
  ],
  providers: [provideDevelopersPageScope()],
  templateUrl: './api-key-dialog.component.html',
  styleUrl: './api-key-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ApiKeyDialogComponent {
  private developersService = inject(DevelopersService);
  private destroyRef = inject(DestroyRef);
  private scopeLabels = translateObjectSignal('scopes', {}, DEVELOPERS_SCOPE);
  private expiryLabels = translateObjectSignal('expiry', {}, DEVELOPERS_SCOPE);

  protected readonly isCreating = this.developersService.isCreating;
  protected readonly fieldErrors = this.developersService.fieldErrors;
  protected readonly nameMaxLength = API_KEY_NAME_MAX_LENGTH;
  protected readonly created = signal<CreatedApiKey | null>(null);

  protected readonly form = new FormGroup<ApiKeyFormControls>({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(API_KEY_NAME_MAX_LENGTH)],
    }),
    scopes: new FormControl<ApiKeyScope[]>([ApiKeyScope.ContactsRead], {
      nonNullable: true,
      validators: [Validators.required],
    }),
    expiry: new FormControl(ApiKeyExpiry.Quarter, { nonNullable: true }),
  });

  protected readonly scopeOptions = computed<DevelopersOption<ApiKeyScope>[]>(() => {
    const labels = this.scopeLabels();
    return API_KEY_SCOPES.map((scope) => ({ value: scope, label: labels?.[scope] ?? scope }));
  });
  protected readonly expiryOptions = computed<DevelopersOption<ApiKeyExpiry>[]>(() => {
    const labels = this.expiryLabels();
    return API_KEY_EXPIRIES.map((expiry) => ({ value: expiry, label: labels?.[expiry] ?? '' }));
  });

  constructor() {
    this.developersService.clearFieldErrors();
  }

  createApiKey(): void {
    this.developersService
      .createApiKey(this.form.getRawValue())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((created) => this.created.set(created));
  }
}
