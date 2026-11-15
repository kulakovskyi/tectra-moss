import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxCard } from '@tectra-ng/ui/card';
import { TxField } from '@tectra-ng/ui/field';
import { TxIconField, TxInputCopy } from '@tectra-ng/ui/icon-field';
import { TxInput } from '@tectra-ng/ui/input';

@Component({
  selector: 'moss-api-quickstart',
  imports: [TranslocoDirective, TxCard, TxField, TxIconField, TxInputCopy, TxInput],
  templateUrl: './api-quickstart.component.html',
  styleUrl: './api-quickstart.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ApiQuickstartComponent {
  readonly baseUrl = input.required<string>();
  readonly keyPrefix = input<string | null>(null);

  protected readonly header = computed(
    () => `Authorization: Bearer ${this.keyPrefix() ?? 'mk_live_'}…`,
  );
  protected readonly request = computed(
    () => `curl ${this.baseUrl()}/contacts -H "Authorization: Bearer $MOSS_API_KEY"`,
  );
}
