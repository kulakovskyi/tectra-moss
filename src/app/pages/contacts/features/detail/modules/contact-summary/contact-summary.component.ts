import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxButton } from '@tectra-ng/ui/button';
import { Contact } from '@moss-api/contacts';
import { ContactStatusPillComponent } from '@moss-pages/contacts/shared/contact-status';

@Component({
  selector: 'moss-contact-summary',
  imports: [TranslocoDirective, TxAvatar, TxButton, ContactStatusPillComponent],
  templateUrl: './contact-summary.component.html',
  styleUrl: './contact-summary.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactSummaryComponent {
  readonly contact = input.required<Contact>();
}
