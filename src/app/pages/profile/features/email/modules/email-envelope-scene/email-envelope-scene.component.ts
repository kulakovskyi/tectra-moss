import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxConfetti } from '@tectra-ng/blocks/confetti';
import { TxIcon } from '@tectra-ng/icons';
import { EMAIL_CODE_LENGTH, EMAIL_CONFETTI_DELAY_MS } from '../../data/profile-email.data';

@Component({
  selector: 'moss-email-envelope-scene',
  imports: [TranslocoDirective, TxConfetti, TxIcon],
  templateUrl: './email-envelope-scene.component.html',
  styleUrl: './email-envelope-scene.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class EmailEnvelopeSceneComponent {
  protected readonly confettiDelay = EMAIL_CONFETTI_DELAY_MS;

  readonly email = input('');
  readonly code = input('');
  readonly isCodeSent = input(false);
  readonly isConfirmed = input(false);

  protected readonly slots = computed(() =>
    Array.from({ length: EMAIL_CODE_LENGTH }, (_, index) => this.code()[index] ?? ''),
  );
}
