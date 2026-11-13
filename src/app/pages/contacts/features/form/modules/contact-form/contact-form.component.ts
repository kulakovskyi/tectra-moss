import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  input,
  untracked,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { TxField } from '@tectra-ng/ui/field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxMessage } from '@tectra-ng/ui/message';
import { TxSelect } from '@tectra-ng/ui/select';
import { trackFormChanges } from '@tectra-ng/utils/form-changes';
import { TxScrollToInvalid } from '@tectra-ng/utils/form-validation';
import { TxGoBack } from '@tectra-ng/utils/go-back';
import { ContactStatus } from '@moss-api/contacts';
import { CONTACT_STATUSES } from '@moss-pages/contacts/shared/contact-status';
import { ContactsService, toContactDraft } from '@moss-pages/contacts/shared/contacts-state';
import { ErrorMessagePipe, asApiError } from '@moss-pages/shared/errors';
import { UnsavedChanges } from '@moss-pages/shared/guards';
import {
  CONTACT_NAME_MAX_LENGTH,
  CONTACT_PHONE_PATTERN,
  CONTACT_TEXT_MAX_LENGTH,
} from '../../data/contact-form.data';
import { CONTACT_FORM_SCOPE } from '../../data/contact-form-scope.data';
import { provideContactFormScope } from '../../providers/transloco.provider';
import { ContactFormControls, ContactFormOption } from '../../types/contact-form.interface';
import { ContactFormSkeletonComponent } from '../contact-form-skeleton/contact-form-skeleton.component';

@Component({
  selector: 'moss-contact-form',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxPageHeader,
    TxButton,
    TxField,
    TxInput,
    TxMessage,
    TxSelect,
    TxScrollToInvalid,
    TxGoBack,
    ErrorMessagePipe,
    ContactFormSkeletonComponent,
  ],
  providers: [provideContactFormScope()],
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactFormComponent implements UnsavedChanges {
  private contactsService = inject(ContactsService);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);
  private statusTexts = translateObjectSignal('status', {}, CONTACT_FORM_SCOPE);

  readonly id = input<string>();

  readonly form = new FormGroup<ContactFormControls>({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(CONTACT_NAME_MAX_LENGTH)],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    phone: new FormControl('', {
      nonNullable: true,
      validators: [Validators.pattern(CONTACT_PHONE_PATTERN)],
    }),
    company: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(CONTACT_TEXT_MAX_LENGTH)],
    }),
    jobTitle: new FormControl('', {
      nonNullable: true,
      validators: [Validators.maxLength(CONTACT_TEXT_MAX_LENGTH)],
    }),
    status: new FormControl(ContactStatus.Lead, { nonNullable: true }),
    ownerId: new FormControl(this.contactsService.currentUserId() ?? '', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  readonly changes = trackFormChanges(this.form);

  protected readonly contact = this.contactsService.contactResource(this.id);
  protected readonly isSaving = this.contactsService.isSaving;
  protected readonly fieldErrors = this.contactsService.fieldErrors;
  protected readonly isEdit = computed(() => !!this.id());
  protected readonly isLoadingContact = computed(
    () => this.isEdit() && this.contact.isLoading() && !this.contact.hasValue(),
  );
  protected readonly isNotFound = computed(() => {
    return asApiError(this.contact.error())?.status === 404;
  });
  protected readonly statusOptions = computed<ContactFormOption[]>(() => {
    const texts = this.statusTexts();
    return CONTACT_STATUSES.map((status) => ({ label: texts?.[status] ?? '', value: status }));
  });
  protected readonly ownerOptions = computed<ContactFormOption[]>(() =>
    (this.contactsService.owners.hasValue() ? this.contactsService.owners.value() : []).map(
      (owner) => ({ label: owner.name, value: owner.id }),
    ),
  );
  protected readonly backLink = computed(() =>
    this.id() ? ['/contacts', this.id() ?? ''] : ['/contacts'],
  );

  constructor() {
    this.contactsService.clearFieldErrors();
    effect(() => {
      const contact = this.contact.hasValue() ? this.contact.value() : undefined;
      if (contact) {
        untracked(() => {
          this.form.reset(toContactDraft(contact));
          this.changes.commit();
        });
      }
    });
  }

  hasUnsavedChanges(): boolean {
    return this.changes.changed() && !this.isSaving();
  }

  saveContact(): void {
    this.contactsService
      .saveContact(this.form.getRawValue(), this.id())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((contact) => {
        this.changes.commit();
        void this.router.navigate(['/contacts', contact.id]);
      });
  }
}
