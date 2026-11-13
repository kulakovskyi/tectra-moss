import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxButton } from '@tectra-ng/ui/button';
import { SessionUser } from '@moss-api/auth';
import { PROFILE_AVATAR_SIZE } from '../../data/profile-general.data';

@Component({
  selector: 'moss-profile-photo',
  imports: [TranslocoDirective, TxIcon, TxAvatar, TxButton],
  templateUrl: './profile-photo.component.html',
  styleUrl: './profile-photo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfilePhotoComponent {
  protected readonly avatarSize = PROFILE_AVATAR_SIZE;

  readonly user = input.required<SessionUser>();
  readonly isLoading = input(false);

  readonly photoSelected = output<File>();
  readonly photoRemoved = output();

  selectPhoto(event: Event): void {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) {
      return;
    }
    const file = target.files?.item(0);
    if (file) {
      this.photoSelected.emit(file);
    }
    target.value = '';
  }
}
