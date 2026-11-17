import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxButton } from '@tectra-ng/ui/button';
import { TxChipsInput } from '@tectra-ng/ui/chips-input';
import {
  TxDialogClose,
  TxDialogContent,
  TxDialogFooter,
  TxDialogHeader,
  injectDialogRef,
} from '@tectra-ng/ui/dialog';
import { TxEmailSuggestion, suggestEmail } from '@tectra-ng/ui/email-suggestion';
import { TxField } from '@tectra-ng/ui/field';
import { TxSelect } from '@tectra-ng/ui/select';
import { TxTextarea } from '@tectra-ng/ui/textarea';
import { TxScrollToInvalid } from '@tectra-ng/utils/form-validation';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';
import { MossRole } from '@moss-api/auth';
import {
  USERS_EMAIL_DOMAINS,
  USERS_INVITE_LIMIT,
  USERS_INVITE_MESSAGE_MAX,
  USERS_INVITE_SEPARATOR,
  USERS_ROLES,
} from '../../data/users-page.data';
import { USERS_PAGE_SCOPE } from '../../data/users-page-scope.data';
import { inviteEmailsValidator } from '../../functions/invite-emails.validator';
import { provideUsersPageScope } from '../../providers/transloco.provider';
import { UsersService } from '../../services/users.service';
import { UsersFilterOption } from '../../types/users-filter-option.interface';
import { UsersInviteControls } from '../../types/users-invite-controls.interface';

@Component({
  selector: 'moss-users-invite-dialog',
  imports: [
    ReactiveFormsModule,
    TranslocoDirective,
    TxButton,
    TxChipsInput,
    TxDialogClose,
    TxDialogContent,
    TxDialogFooter,
    TxDialogHeader,
    TxEmailSuggestion,
    TxField,
    TxSelect,
    TxTextarea,
    TxScrollToInvalid,
    TxPluralFormPipe,
  ],
  providers: [provideUsersPageScope()],
  templateUrl: './users-invite-dialog.component.html',
  styleUrl: './users-invite-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsersInviteDialogComponent {
  private usersService = inject(UsersService);
  private destroyRef = inject(DestroyRef);
  private dialogRef = injectDialogRef<number>();
  private roleTexts = translateObjectSignal('roles', {}, USERS_PAGE_SCOPE);

  protected readonly domains = USERS_EMAIL_DOMAINS;
  protected readonly inviteLimit = USERS_INVITE_LIMIT;
  protected readonly separator = USERS_INVITE_SEPARATOR;
  protected readonly isInviting = this.usersService.isInviting;
  protected readonly inviteErrors = this.usersService.inviteErrors;

  readonly form = new FormGroup<UsersInviteControls>({
    emails: new FormControl<string[]>([], {
      nonNullable: true,
      validators: [Validators.required, inviteEmailsValidator],
    }),
    role: new FormControl(MossRole.Agent, { nonNullable: true, validators: [Validators.required] }),
    message: new FormControl('', {
      nonNullable: true,
      validators: [Validators.maxLength(USERS_INVITE_MESSAGE_MAX)],
    }),
  });

  private readonly emailsValue = toSignal(this.form.controls.emails.valueChanges, {
    initialValue: this.form.controls.emails.value,
  });

  protected readonly roleValue = toSignal(this.form.controls.role.valueChanges, {
    initialValue: this.form.controls.role.value,
  });
  protected readonly typedEmail = signal('');
  protected readonly emailsCount = computed(() => this.emailsValue().length);
  protected readonly suggestionSource = computed(() => {
    const typed = this.typedEmail().trim();
    if (typed && suggestEmail(typed, USERS_EMAIL_DOMAINS)) {
      return typed;
    }
    return this.emailsValue().find((email) => suggestEmail(email, USERS_EMAIL_DOMAINS)) ?? null;
  });
  protected readonly roleOptions = computed<UsersFilterOption<MossRole>[]>(() => {
    const texts = this.roleTexts();
    return USERS_ROLES.map((role) => ({ label: texts?.[role] ?? '', value: role }));
  });

  constructor() {
    this.usersService.clearInviteErrors();
    this.form.controls.emails.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.usersService.clearInviteErrors());
  }

  replaceEmail(source: string, email: string): void {
    if (source === this.typedEmail().trim()) {
      this.typedEmail.set(email);
      return;
    }
    const emails = this.form.controls.emails.value;
    this.form.controls.emails.setValue(
      emails
        .map((item) => (item === source ? email : item))
        .filter((item, index, list) => list.indexOf(item) === index),
    );
  }

  inviteUsers(): void {
    this.usersService
      .inviteUsers(this.form.getRawValue())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((users) => this.dialogRef.close(users.length));
  }
}
