import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { TxTimeline, TxTimelineContent, TxTimelineMarker } from '@tectra-ng/ui/timeline';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';
import { InvoiceEvent } from '@moss-api/invoices';
import { INVOICE_EVENT_ICONS } from '../../data/invoice-detail.data';

@Component({
  selector: 'moss-invoice-history',
  imports: [
    TranslocoDirective,
    TxIcon,
    TxTimeline,
    TxTimelineContent,
    TxTimelineMarker,
    TxRelativeTimePipe,
  ],
  templateUrl: './invoice-history.component.html',
  styleUrl: './invoice-history.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InvoiceHistoryComponent {
  readonly events = input.required<InvoiceEvent[]>();

  protected readonly eventIcons = INVOICE_EVENT_ICONS;
}
