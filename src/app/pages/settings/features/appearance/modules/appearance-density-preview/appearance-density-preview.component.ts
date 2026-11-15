import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxPill } from '@tectra-ng/ui/pill';
import { AppearanceDensity } from '@moss-api/settings';
import {
  APPEARANCE_PREVIEW_ROWS,
  APPEARANCE_STATUS_TONES,
} from '../../data/settings-appearance.data';

@Component({
  selector: 'moss-appearance-density-preview',
  imports: [TranslocoDirective, TxAvatar, TxPill],
  templateUrl: './appearance-density-preview.component.html',
  styleUrl: './appearance-density-preview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppearanceDensityPreviewComponent {
  readonly density = input.required<AppearanceDensity>();

  protected readonly rows = APPEARANCE_PREVIEW_ROWS;
  protected readonly tones = APPEARANCE_STATUS_TONES;
  protected readonly isCompact = computed(() => this.density() === AppearanceDensity.Compact);
}
