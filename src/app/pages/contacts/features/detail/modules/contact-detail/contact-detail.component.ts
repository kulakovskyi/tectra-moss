import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  input,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { FormControl } from '@angular/forms';
import { TranslocoDirective, TranslocoService } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import { TxConfirmService } from '@tectra-ng/ui/confirm';
import { TxFileUploadHandlerEvent } from '@tectra-ng/ui/file-upload';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxGoBack } from '@tectra-ng/utils/go-back';
import { TxTitle } from '@tectra-ng/utils/title';
import { firstValueFrom } from 'rxjs';
import { ContactFile, ContactNote } from '@moss-api/contacts';
import { ContactsService } from '@moss-pages/contacts/shared/contacts-state';
import { MossSessionService } from '@moss-pages/shared/auth';
import { ErrorMessagePipe, asApiError } from '@moss-pages/shared/errors';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import { findMentions } from '../../functions/find-mentions';
import { provideContactDetailScope } from '../../providers/transloco.provider';
import { ContactDetailService } from '../../services/contact-detail.service';
import { ContactActivityComponent } from '../contact-activity/contact-activity.component';
import { ContactDealsComponent } from '../contact-deals/contact-deals.component';
import { ContactFilesComponent } from '../contact-files/contact-files.component';
import { ContactNotesComponent } from '../contact-notes/contact-notes.component';
import { ContactDetailSkeletonComponent } from '../contact-detail-skeleton/contact-detail-skeleton.component';
import { ContactFactsComponent } from '../contact-facts/contact-facts.component';
import { ContactSummaryComponent } from '../contact-summary/contact-summary.component';

@Component({
  selector: 'moss-contact-detail',
  imports: [
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxPageHeader,
    TxButton,
    TxMessage,
    TxMessageActions,
    TxGoBack,
    ErrorMessagePipe,
    ContactDetailSkeletonComponent,
    ContactFactsComponent,
    ContactSummaryComponent,
    TxCard,
    ContactActivityComponent,
    ContactDealsComponent,
    ContactFilesComponent,
    ContactNotesComponent,
  ],
  providers: [provideContactDetailScope(), ContactDetailService],
  templateUrl: './contact-detail.component.html',
  styleUrl: './contact-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactDetailComponent {
  private contactsService = inject(ContactsService);
  private txConfirmService = inject(TxConfirmService);
  private translocoService = inject(TranslocoService);
  private txTitle = inject(TxTitle);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);
  private contactDetailService = inject(ContactDetailService);
  private mossSessionService = inject(MossSessionService);

  readonly id = input.required<string>();

  protected readonly activity = this.contactDetailService.activity;
  protected readonly deals = this.contactDetailService.deals;
  protected readonly notes = this.contactDetailService.notes;
  protected readonly files = this.contactDetailService.files;
  protected readonly activityItems = this.contactDetailService.activityItems;
  protected readonly dealItems = this.contactDetailService.dealItems;
  protected readonly noteItems = this.contactDetailService.noteItems;
  protected readonly fileItems = this.contactDetailService.fileItems;
  protected readonly people = this.contactDetailService.peopleItems;
  protected readonly images = this.contactDetailService.images;
  protected readonly isSavingNote = this.contactDetailService.isSavingNote;
  protected readonly deletingNoteId = this.contactDetailService.deletingNoteId;
  protected readonly deletingFileId = this.contactDetailService.deletingFileId;
  protected readonly currentUserId = computed(() => this.mossSessionService.user()?.id ?? null);
  protected readonly noteControl = new FormControl('', { nonNullable: true });

  protected readonly contact = this.contactsService.contactResource(this.id);
  protected readonly deletingId = this.contactsService.deletingId;
  protected readonly isNotFound = computed(() => {
    return asApiError(this.contact.error())?.status === 404;
  });

  constructor() {
    effect(() => {
      this.txTitle.setPage(this.contact.hasValue() ? this.contact.value()?.name : undefined, {
        translate: false,
      });
    });
  }

  reloadContact(): void {
    this.contact.reload();
  }

  addNote(): void {
    const text = this.noteControl.value.trim();
    if (!text) {
      return;
    }
    this.contactDetailService
      .addContactNote({ text, mentions: findMentions(text, this.people()) })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.noteControl.reset());
  }

  async confirmDeleteNote(note: ContactNote): Promise<void> {
    const key = `${MossTranslationScope.ContactDetail}.confirmDeleteNote`;
    await this.txConfirmService.dialog({
      title: this.translocoService.translate(`${key}.title`),
      message: this.translocoService.translate(`${key}.message`),
      severity: 'danger',
      icon: 'trash',
      acceptLabel: this.translocoService.translate(`${key}.accept`),
      rejectLabel: this.translocoService.translate(`${key}.reject`),
      accept: () =>
        firstValueFrom(
          this.contactDetailService
            .deleteContactNote(note)
            .pipe(takeUntilDestroyed(this.destroyRef)),
          { defaultValue: undefined },
        ),
    });
  }

  uploadFiles(event: TxFileUploadHandlerEvent): void {
    const failed = this.translocoService.translate(
      `${MossTranslationScope.ContactDetail}.files.uploadFailed`,
    );
    this.contactDetailService
      .uploadContactFiles(event.files)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((uploaded) => (uploaded ? event.complete() : event.fail(failed)));
  }

  async confirmDeleteFile(file: ContactFile): Promise<void> {
    const key = `${MossTranslationScope.ContactDetail}.confirmDeleteFile`;
    await this.txConfirmService.dialog({
      title: this.translocoService.translate(`${key}.title`, { name: file.name }),
      message: this.translocoService.translate(`${key}.message`),
      severity: 'danger',
      icon: 'trash',
      acceptLabel: this.translocoService.translate(`${key}.accept`),
      rejectLabel: this.translocoService.translate(`${key}.reject`),
      accept: () =>
        firstValueFrom(
          this.contactDetailService
            .deleteContactFile(file)
            .pipe(takeUntilDestroyed(this.destroyRef)),
          { defaultValue: undefined },
        ),
    });
  }

  reloadActivity(): void {
    this.activity.reload();
  }

  reloadNotes(): void {
    this.notes.reload();
  }

  reloadDeals(): void {
    this.deals.reload();
  }

  reloadFiles(): void {
    this.files.reload();
  }

  async confirmDelete(): Promise<void> {
    const contact = this.contact.hasValue() ? this.contact.value() : undefined;
    if (!contact) {
      return;
    }
    const key = `${MossTranslationScope.ContactDetail}.confirmDelete`;
    const deleted = await this.txConfirmService.dialog({
      title: this.translocoService.translate(`${key}.title`, { name: contact.name }),
      message: this.translocoService.translate(`${key}.message`),
      severity: 'danger',
      icon: 'trash',
      acceptLabel: this.translocoService.translate(`${key}.accept`),
      rejectLabel: this.translocoService.translate(`${key}.reject`),
      accept: () =>
        firstValueFrom(
          this.contactsService.deleteContact(contact.id).pipe(takeUntilDestroyed(this.destroyRef)),
        ),
    });
    if (deleted) {
      void this.router.navigate(['/contacts']);
    }
  }
}
