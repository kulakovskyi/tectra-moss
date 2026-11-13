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
import { TranslocoDirective, TranslocoService } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { TxConfirmService } from '@tectra-ng/ui/confirm';
import { TxMessage } from '@tectra-ng/ui/message';
import { TxGoBack } from '@tectra-ng/utils/go-back';
import { TxTitle } from '@tectra-ng/utils/title';
import { firstValueFrom } from 'rxjs';
import { ContactsService } from '@moss-pages/contacts/shared/contacts-state';
import { ErrorMessagePipe, asApiError } from '@moss-pages/shared/errors';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import { provideContactDetailScope } from '../../providers/transloco.provider';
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
    TxGoBack,
    ErrorMessagePipe,
    ContactDetailSkeletonComponent,
    ContactFactsComponent,
    ContactSummaryComponent,
  ],
  providers: [provideContactDetailScope()],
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

  readonly id = input.required<string>();

  protected readonly contact = this.contactsService.contactResource(this.id);
  protected readonly deletingId = this.contactsService.deletingId;
  protected readonly isNotFound = computed(() => {
    return asApiError(this.contact.error())?.status === 404;
  });

  constructor() {
    effect(() => {
      this.txTitle.setPage(this.contact.hasValue() ? this.contact.value()?.name : undefined);
    });
  }

  reloadContact(): void {
    this.contact.reload();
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
