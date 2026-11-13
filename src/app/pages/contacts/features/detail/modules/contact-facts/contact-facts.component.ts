import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';
import { Contact } from '@moss-api/contacts';
import { MossDatePipe } from '@moss-pages/shared/i18n';

@Component({
  selector: 'moss-contact-facts',
  imports: [MossDatePipe, TranslocoDirective, TxIcon, TxAvatar, TxRelativeTimePipe],
  templateUrl: './contact-facts.component.html',
  styleUrl: './contact-facts.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactFactsComponent {
  readonly contact = input.required<Contact>();
}
