import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';
import { ContactActivity } from '@moss-api/contacts';

@Component({
  selector: 'moss-contact-activity-item',
  imports: [TranslocoDirective, TxRelativeTimePipe],
  templateUrl: './contact-activity-item.component.html',
  styleUrl: './contact-activity-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactActivityItemComponent {
  readonly activity = input.required<ContactActivity>();
}
