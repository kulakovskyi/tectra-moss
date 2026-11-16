import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TxCard } from '@tectra-ng/ui/card';

@Component({
  selector: 'moss-gallery-section',
  imports: [TxCard],
  templateUrl: './gallery-section.component.html',
  styleUrl: './gallery-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GallerySectionComponent {
  readonly title = input.required<string>();
  readonly text = input<string>();
  readonly anchor = input<string>();
}
