import { ChangeDetectionStrategy, Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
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
import { TxMessage } from '@tectra-ng/ui/message';
import { TxRadioButton, TxRadioGroup } from '@tectra-ng/ui/radio-button';
import { MossRole } from '@moss-api/auth';
import { USERS_ROLES } from '../../data/users-page.data';
import { provideUsersPageScope } from '../../providers/transloco.provider';
import { UsersService } from '../../services/users.service';
import { UserRoleDialogData } from '../../types/user-role-dialog-data.interface';

@Component({
  selector: 'moss-user-role-dialog',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    TranslocoDirective,
    TxButton,
    TxDialogClose,
    TxDialogContent,
    TxDialogFooter,
    TxDialogHeader,
    TxMessage,
    TxRadioButton,
    TxRadioGroup,
  ],
  providers: [provideUsersPageScope()],
  templateUrl: './user-role-dialog.component.html',
  styleUrl: './user-role-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserRoleDialogComponent {
  private usersService = inject(UsersService);
  private destroyRef = inject(DestroyRef);
  private dialogRef = injectDialogRef<MossRole>();

  protected readonly data = injectDialogData<UserRoleDialogData>();
  protected readonly roles = USERS_ROLES;
  protected readonly isChangingRole = this.usersService.isChangingRole;
  protected readonly roleError = this.usersService.roleError;

  readonly role = new FormControl<MossRole>(this.data.user.role, { nonNullable: true });

  protected readonly roleValue = toSignal(this.role.valueChanges, {
    initialValue: this.role.value,
  });

  constructor() {
    this.usersService.clearRoleError();
  }

  changeUserRole(): void {
    if (this.roleValue() === this.data.user.role || this.isChangingRole()) {
      return;
    }
    this.usersService
      .changeUserRole(this.data.user, this.role.value)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((user) => this.dialogRef.close(user.role));
  }
}
