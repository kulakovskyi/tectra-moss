import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { Contact } from '@moss-api/contacts';

@Component({
  selector: 'moss-contact-facts',
  imports: [TranslocoDirective, TxIcon, TxAvatar, TxRelativeTimePipe, TxDatePipe],
  templateUrl: './contact-facts.component.html',
  styleUrl: './contact-facts.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactFactsComponent {
  readonly contact = input.required<Contact>();
}
