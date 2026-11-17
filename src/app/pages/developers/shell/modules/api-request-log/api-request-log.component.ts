import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxCard } from '@tectra-ng/ui/card';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxTag } from '@tectra-ng/ui/tag';
import { TxVirtualScroller, TxVirtualScrollerItem } from '@tectra-ng/ui/virtual-scroller';
import { TxBreakpoints } from '@tectra-ng/utils/breakpoint';
import { TX_DATE_FORMATS, TxDatePipe } from '@tectra-ng/utils/date';
import { TxHttpStatusLabelPipe, TxHttpStatusTonePipe } from '@tectra-ng/utils/http';
import { TxNumberPipe } from '@tectra-ng/utils/number';
import { ApiRequest } from '@moss-api/api-keys';
import {
  REQUEST_LOG_HEIGHT,
  REQUEST_METHOD_SEVERITY,
  REQUEST_ROW_SIZE,
  REQUEST_ROW_SIZE_MOBILE,
} from '../../data/developers.data';

@Component({
  selector: 'moss-api-request-log',
  imports: [
    TranslocoDirective,
    TxCard,
    TxPill,
    TxTag,
    TxVirtualScroller,
    TxVirtualScrollerItem,
    TxDatePipe,
    TxHttpStatusLabelPipe,
    TxHttpStatusTonePipe,
    TxNumberPipe,
  ],
  templateUrl: './api-request-log.component.html',
  styleUrl: './api-request-log.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ApiRequestLogComponent {
  private txBreakpoints = inject(TxBreakpoints);

  readonly requests = input.required<ApiRequest[]>();

  protected readonly TX_DATE_FORMATS = TX_DATE_FORMATS;
  protected readonly methodSeverity = REQUEST_METHOD_SEVERITY;
  protected readonly height = REQUEST_LOG_HEIGHT;
  protected readonly rowSize = computed(() =>
    this.txBreakpoints.isMobile() ? REQUEST_ROW_SIZE_MOBILE : REQUEST_ROW_SIZE,
  );
  protected readonly trackRequest = (_index: number, request: ApiRequest | undefined) =>
    request?.id;
}
