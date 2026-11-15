import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxButton } from '@tectra-ng/ui/button';
import { TxField } from '@tectra-ng/ui/field';
import { TxInputNumber } from '@tectra-ng/ui/input-number';
import { TxListInput } from '@tectra-ng/ui/list-input';
import { DEAL_QUANTITY_MAX } from '../../data/deal-detail.data';
import { DealLineItemChange } from '../../types/deal-line-item-change.interface';
import { DealLineItemRow } from '../../types/deal-line-item-row.interface';

@Component({
  selector: 'moss-deal-line-items',
  imports: [
    FormsModule,
    TranslocoDirective,
    TxEmptyState,
    TxAmount,
    TxButton,
    TxField,
    TxInputNumber,
    TxListInput,
  ],
  templateUrl: './deal-line-items.component.html',
  styleUrl: './deal-line-items.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DealLineItemsComponent {
  readonly rows = input.required<DealLineItemRow[]>();
  readonly total = input(0);
  readonly currency = input.required<string>();
  readonly dealAmount = input(0);
  readonly changed = input(false);
  readonly isSaving = input(false);
  readonly isSavingAmount = input(false);

  readonly itemChanged = output<DealLineItemChange>();
  readonly itemRemoved = output<string>();
  readonly itemsAdded = output<string[]>();
  readonly saved = output();
  readonly reverted = output();
  readonly totalApplied = output();

  protected readonly quantityMax = DEAL_QUANTITY_MAX;
  protected readonly text = signal('');
  protected readonly names = signal<string[]>([]);

  changeQuantity(id: string, value: number | null): void {
    this.itemChanged.emit({ id, field: 'quantity', value: value ?? 0 });
  }

  changePrice(id: string, value: number | null): void {
    this.itemChanged.emit({ id, field: 'price', value: value ?? 0 });
  }

  addItems(): void {
    this.itemsAdded.emit(this.names());
    this.text.set('');
    this.names.set([]);
  }
}
