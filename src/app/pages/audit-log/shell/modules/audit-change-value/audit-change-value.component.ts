import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { TxNumberPipe } from '@tectra-ng/utils/number';
import { AuditValue, AuditValueKind } from '@moss-api/audit-log';
import { AUDIT_CURRENCY } from '../../data/audit-log.data';

@Component({
  selector: 'moss-audit-change-value',
  imports: [TranslocoDirective, TxAmount, TxDatePipe, TxNumberPipe],
  templateUrl: './audit-change-value.component.html',
  styleUrl: './audit-change-value.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.aria-label]': 'label()', role: 'group' },
})
export class AuditChangeValueComponent {
  readonly value = input.required<AuditValue>();
  readonly kind = input.required<AuditValueKind>();
  readonly label = input<string>();
  readonly removed = input(false, { transform: booleanAttribute });

  protected readonly AuditValueKind = AuditValueKind;
  protected readonly currency = AUDIT_CURRENCY;
}
