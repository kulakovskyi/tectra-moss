import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxConfetti } from '@tectra-ng/blocks/confetti';
import { TxMascot, TxMascotState } from '@tectra-ng/blocks/mascot';
import { TxButton } from '@tectra-ng/ui/button';
import { TxProgressBar } from '@tectra-ng/ui/progress-bar';
import { OnboardingGuideMessage } from '../../types/onboarding-guide-message.type';

@Component({
  selector: 'moss-onboarding-guide',
  imports: [RouterLink, TranslocoDirective, TxConfetti, TxMascot, TxButton, TxProgressBar],
  templateUrl: './onboarding-guide.component.html',
  styleUrl: './onboarding-guide.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OnboardingGuideComponent {
  readonly doneCount = input.required<number>();
  readonly total = input.required<number>();
  readonly isBusy = input(false);

  protected readonly isComplete = computed(() => this.doneCount() === this.total());
  protected readonly percent = computed(() =>
    this.total() ? Math.round((this.doneCount() / this.total()) * 100) : 0,
  );
  protected readonly message = computed<OnboardingGuideMessage>(() => {
    const done = this.doneCount();
    const total = this.total();
    if (done === total) {
      return 'done';
    }
    if (done === 0) {
      return 'none';
    }
    if (done === total - 1) {
      return 'almost';
    }
    return done * 2 >= total ? 'halfway' : 'started';
  });
  protected readonly mascotState = computed<TxMascotState>(() => {
    if (this.isBusy()) {
      return 'thinking';
    }
    const message = this.message();
    if (message === 'done') {
      return 'dancing';
    }
    if (message === 'none') {
      return 'waving';
    }
    return message === 'almost' ? 'hopping' : 'idle';
  });
}
