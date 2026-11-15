import { ChangeDetectionStrategy, Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxButton } from '@tectra-ng/ui/button';
import {
  TxDialogClose,
  TxDialogContent,
  TxDialogFooter,
  TxDialogHeader,
  injectDialogData,
  injectDialogRef,
} from '@tectra-ng/ui/dialog';
import { TxEmailSuggestion } from '@tectra-ng/ui/email-suggestion';
import { TxField } from '@tectra-ng/ui/field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxTextarea } from '@tectra-ng/ui/textarea';
import { TxScrollToInvalid } from '@tectra-ng/utils/form-validation';
import { INBOX_EMAIL_DOMAINS } from '../../data/inbox.data';
import { provideInboxPageScope } from '../../providers/transloco.provider';
import { InboxService } from '../../services/inbox.service';
import { InboxComposeControls } from '../../types/inbox-compose-controls.interface';
import { InboxComposeData } from '../../types/inbox-compose-data.interface';

@Component({
  selector: 'moss-inbox-compose-dialog',
  imports: [
    ReactiveFormsModule,
    TranslocoDirective,
    TxButton,
    TxDialogClose,
    TxDialogContent,
    TxDialogFooter,
    TxDialogHeader,
    TxEmailSuggestion,
    TxField,
    TxInput,
    TxTextarea,
    TxScrollToInvalid,
  ],
  providers: [provideInboxPageScope()],
  templateUrl: './inbox-compose-dialog.component.html',
  styleUrl: './inbox-compose-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InboxComposeDialogComponent {
  private inboxService = inject(InboxService);
  private destroyRef = inject(DestroyRef);
  private dialogRef = injectDialogRef<string>();
  private data = injectDialogData<InboxComposeData>();

  protected readonly domains = INBOX_EMAIL_DOMAINS;
  protected readonly isSending = this.inboxService.isSendingMessage;
  protected readonly fieldErrors = this.inboxService.composeErrors;

  readonly form = new FormGroup<InboxComposeControls>({
    to: new FormControl(this.data.to, {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    subject: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(160)],
    }),
    text: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  protected readonly typedEmail = toSignal(this.form.controls.to.valueChanges, {
    initialValue: this.form.controls.to.value,
  });

  constructor() {
    this.inboxService.clearComposeErrors();
  }

  applyEmail(email: string): void {
    this.form.controls.to.setValue(email);
  }

  sendMessage(): void {
    this.inboxService
      .sendNewMessage(this.form.getRawValue())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((conversation) => this.dialogRef.close(conversation.id));
  }
}
