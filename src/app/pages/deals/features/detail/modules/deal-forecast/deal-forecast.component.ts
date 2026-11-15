import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxButton } from '@tectra-ng/ui/button';
import { TxField } from '@tectra-ng/ui/field';
import { TxKnob } from '@tectra-ng/ui/knob';
import { TxRating } from '@tectra-ng/ui/rating';
import { TxSlider } from '@tectra-ng/ui/slider';
import {
  DEAL_KNOB_SIZE,
  DEAL_PRIORITY_STARS,
  DEAL_PROBABILITY_MARKS,
  DEAL_PROBABILITY_STEP,
} from '../../data/deal-detail.data';

@Component({
  selector: 'moss-deal-forecast',
  imports: [FormsModule, TranslocoDirective, TxButton, TxField, TxKnob, TxRating, TxSlider],
  templateUrl: './deal-forecast.component.html',
  styleUrl: './deal-forecast.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DealForecastComponent {
  readonly probability = model.required<number>();
  readonly priority = model.required<number>();
  readonly changed = input(false);
  readonly isSaving = input(false);

  readonly saved = output();
  readonly reverted = output();

  protected readonly step = DEAL_PROBABILITY_STEP;
  protected readonly marks = DEAL_PROBABILITY_MARKS;
  protected readonly stars = DEAL_PRIORITY_STARS;
  protected readonly knobSize = DEAL_KNOB_SIZE;

  changePriority(value: number | null): void {
    this.priority.set(value ?? 0);
  }
}
