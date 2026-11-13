import { ChangeDetectionStrategy, Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { TxConfirmService } from '@tectra-ng/ui/confirm';
import { TxField } from '@tectra-ng/ui/field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxMessage } from '@tectra-ng/ui/message';
import { TxPill } from '@tectra-ng/ui/pill';
import { trackFormChanges } from '@tectra-ng/utils/form-changes';
import { TxScrollToInvalid } from '@tectra-ng/utils/form-validation';
import { firstValueFrom } from 'rxjs';
import { ProfileSectionComponent } from '@moss-pages/profile/shared/section';
import { translateObjectSignal } from '@jsverse/transloco';
import {
  PROFILE_COMPANY_MAX_LENGTH,
  PROFILE_NAME_MAX_LENGTH,
} from '../../data/profile-general.data';
import { PROFILE_GENERAL_SCOPE } from '../../data/profile-general-scope.data';
import { provideProfileGeneralScope } from '../../providers/transloco.provider';
import { ProfileGeneralService } from '../../services/profile-general.service';
import { ProfileGeneralControls } from '../../types/profile-general.interface';
import { ProfilePhotoComponent } from '../profile-photo/profile-photo.component';

@Component({
  selector: 'moss-profile-general',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    TranslocoDirective,
    TxPageHeader,
    TxButton,
    TxField,
    TxInput,
    TxMessage,
    TxPill,
    TxScrollToInvalid,
    ProfileSectionComponent,
    ProfilePhotoComponent,
  ],
  providers: [provideProfileGeneralScope(), ProfileGeneralService],
  templateUrl: './profile-general.component.html',
  styleUrl: './profile-general.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfileGeneralComponent {
  private profileGeneralService = inject(ProfileGeneralService);
  private txConfirmService = inject(TxConfirmService);
  private destroyRef = inject(DestroyRef);
  private photoTexts = translateObjectSignal('photo', {}, PROFILE_GENERAL_SCOPE);

  protected readonly user = this.profileGeneralService.user;
  protected readonly isSavingProfile = this.profileGeneralService.isSavingProfile;
  protected readonly isSavingPhoto = this.profileGeneralService.isSavingPhoto;
  protected readonly errorKey = this.profileGeneralService.errorKey;

  readonly form = new FormGroup<ProfileGeneralControls>({
    name: new FormControl(this.user()?.name ?? '', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(PROFILE_NAME_MAX_LENGTH)],
    }),
    company: new FormControl(this.user()?.company ?? '', {
      nonNullable: true,
      validators: [Validators.maxLength(PROFILE_COMPANY_MAX_LENGTH)],
    }),
  });

  readonly changes = trackFormChanges(this.form);

  saveProfile(): void {
    this.profileGeneralService
      .updateProfile(this.form.getRawValue())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((user) => {
        this.form.reset({ name: user.name, company: user.company });
        this.changes.commit();
      });
  }

  confirmPhotoRemoval(): void {
    const texts = this.photoTexts();
    void this.txConfirmService.dialog({
      title: texts?.['removeTitle'] ?? '',
      message: texts?.['removeMessage'] ?? '',
      severity: 'danger',
      icon: 'trash',
      acceptLabel: texts?.['removeConfirm'] ?? '',
      rejectLabel: texts?.['cancel'] ?? '',
      accept: () => firstValueFrom(this.profileGeneralService.updatePhoto(null)),
    });
  }

  savePhoto(file: File | null): void {
    this.profileGeneralService
      .updatePhoto(file)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe();
  }
}
