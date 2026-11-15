import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { TxHighlightText } from '@tectra-ng/ui/highlight-text';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';
import { PRODUCT_CATEGORY_ICONS } from '@moss-pages/products/shared/products-state';
import { PriceListRow } from '../../types/price-list-row.interface';
import { PriceListRowKind } from '../../types/price-list-row-kind.enum';

@Component({
  selector: 'moss-price-list-name',
  imports: [RouterLink, TranslocoDirective, TxIcon, TxHighlightText, TxPluralFormPipe],
  templateUrl: './price-list-name.component.html',
  styleUrl: './price-list-name.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PriceListNameComponent {
  readonly row = input.required<PriceListRow>();
  readonly search = input('');

  protected readonly kinds = PriceListRowKind;
  protected readonly categoryIcons = PRODUCT_CATEGORY_ICONS;
}
