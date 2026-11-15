import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxTag } from '@tectra-ng/ui/tag';
import { MS_IN_WEEK, TxDatePipe, isExpiringWithin, toDate } from '@tectra-ng/utils/date';
import { ApiKeyExpiryState } from '../../types/api-key-expiry-state.type';

@Component({
  selector: 'moss-api-key-expiry',
  imports: [TranslocoDirective, TxTag, TxDatePipe],
  templateUrl: './api-key-expiry.component.html',
  styleUrl: './api-key-expiry.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ApiKeyExpiryComponent {
  readonly expiresAt = input.required<string | null>();

  protected readonly state = computed<ApiKeyExpiryState>(() => {
    const expiresAt = this.expiresAt();
    const date = toDate(expiresAt);
    if (!date) {
      return 'none';
    }
    if (date.getTime() <= Date.now()) {
      return 'expired';
    }
    return isExpiringWithin(expiresAt, MS_IN_WEEK) ? 'soon' : 'active';
  });
}
