import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective } from '@jsverse/transloco';
import { TX_BRAND_COLORS, TX_BRAND_TITLES } from '@tectra-ng/brand-icons';
import { TxIcon } from '@tectra-ng/icons';
import { TxCard } from '@tectra-ng/ui/card';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxToggleSwitch } from '@tectra-ng/ui/toggle-switch';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';
import { Integration } from '@moss-api/settings';

@Component({
  selector: 'moss-integration-card',
  imports: [
    FormsModule,
    TranslocoDirective,
    TxIcon,
    TxCard,
    TxPill,
    TxToggleSwitch,
    TxRelativeTimePipe,
  ],
  templateUrl: './integration-card.component.html',
  styleUrl: './integration-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IntegrationCardComponent {
  readonly integration = input.required<Integration>();
  readonly busy = input(false);
  readonly connectionChange = output<boolean>();

  protected readonly connected = linkedSignal(() => this.integration().connected);
  protected readonly title = computed(() => TX_BRAND_TITLES[this.integration().app]);
  protected readonly brandColor = computed(() => TX_BRAND_COLORS[this.integration().app]);

  changeConnection(connected: boolean): void {
    this.connected.set(connected);
    this.connectionChange.emit(connected);
  }
}
