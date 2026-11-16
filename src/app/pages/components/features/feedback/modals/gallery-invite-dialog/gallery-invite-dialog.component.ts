import { ChangeDetectionStrategy, Component } from '@angular/core';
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
import { TxField } from '@tectra-ng/ui/field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxScrollToInvalid } from '@tectra-ng/utils/form-validation';
import { provideGalleryFeedbackScope } from '../../providers/transloco.provider';
import { GalleryInviteDialogData } from '../../types/gallery-invite-dialog-data.interface';
import { GalleryInviteControls } from '../../types/gallery-invite-form.interface';

@Component({
  selector: 'moss-gallery-invite-dialog',
  imports: [
    ReactiveFormsModule,
    TranslocoDirective,
    TxButton,
    TxDialogClose,
    TxDialogContent,
    TxDialogFooter,
    TxDialogHeader,
    TxField,
    TxInput,
    TxScrollToInvalid,
  ],
  providers: [provideGalleryFeedbackScope()],
  templateUrl: './gallery-invite-dialog.component.html',
  styleUrl: './gallery-invite-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryInviteDialogComponent {
  private dialogRef = injectDialogRef<string>();

  protected readonly data = injectDialogData<GalleryInviteDialogData>();
  protected readonly form = new FormGroup<GalleryInviteControls>({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
  });

  sendInvite(): void {
    this.dialogRef.close(this.form.getRawValue().email);
  }
}
