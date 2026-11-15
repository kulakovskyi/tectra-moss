import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import { TxCheckbox } from '@tectra-ng/ui/checkbox';
import { TxField } from '@tectra-ng/ui/field';
import { TxIconField, TxInputCopy } from '@tectra-ng/ui/icon-field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxMessage } from '@tectra-ng/ui/message';
import { TxPasswordGenerate } from '@tectra-ng/ui/password-generator';
import { TxSlider } from '@tectra-ng/ui/slider';
import { TxTag } from '@tectra-ng/ui/tag';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';
import { WebhookSigning } from '@moss-api/api-keys';
import {
  SIGNING_SECRET_DEFAULT_LENGTH,
  SIGNING_SECRET_MAX_LENGTH,
  SIGNING_SECRET_MIN_LENGTH,
} from '../../data/developers.data';

@Component({
  selector: 'moss-signing-secret',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    TranslocoDirective,
    TxIcon,
    TxButton,
    TxCard,
    TxCheckbox,
    TxField,
    TxIconField,
    TxInputCopy,
    TxInput,
    TxMessage,
    TxPasswordGenerate,
    TxSlider,
    TxTag,
    TxRelativeTimePipe,
  ],
  templateUrl: './signing-secret.component.html',
  styleUrl: './signing-secret.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SigningSecretComponent {
  readonly signing = input.required<WebhookSigning>();
  readonly isSaving = input(false);
  readonly errorKey = input<string | undefined>(undefined);
  readonly saved = output<string>();

  protected readonly minLength = SIGNING_SECRET_MIN_LENGTH;
  protected readonly maxLength = SIGNING_SECRET_MAX_LENGTH;
  protected readonly length = signal(SIGNING_SECRET_DEFAULT_LENGTH);
  protected readonly symbols = signal(false);
  protected readonly secret = new FormControl('', { nonNullable: true });
  protected readonly secretValue = toSignal(this.secret.valueChanges, { initialValue: '' });

  saveSecret(): void {
    this.saved.emit(this.secret.value);
  }
}
