import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxIconField, TxInputIcon } from '@tectra-ng/ui/icon-field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxDebounceInput } from '@tectra-ng/utils/debounce-input';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';

@Component({
  selector: 'moss-help-search',
  imports: [
    TranslocoDirective,
    TxIconField,
    TxInputIcon,
    TxInput,
    TxDebounceInput,
    TxPluralFormPipe,
  ],
  templateUrl: './help-search.component.html',
  styleUrl: './help-search.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HelpSearchComponent {
  readonly search = input('');
  readonly results = input<number | null>(null);

  readonly searched = output<string>();
}
