import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxConfetti } from '@tectra-ng/blocks/confetti';
import { TxIcon } from '@tectra-ng/icons';
import { PASSWORD_CONFETTI_DELAY_MS } from '../../data/profile-password.data';
import { PasswordRule } from '../../types/profile-password.interface';
import { PasswordSceneState } from '../../types/password-scene-state.type';

@Component({
  selector: 'moss-password-lock-scene',
  imports: [TranslocoDirective, TxConfetti, TxIcon],
  templateUrl: './password-lock-scene.component.html',
  styleUrl: './password-lock-scene.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class PasswordLockSceneComponent {
  protected readonly confettiDelay = PASSWORD_CONFETTI_DELAY_MS;

  readonly rules = input.required<PasswordRule[]>();
  readonly state = input<PasswordSceneState>('open');
}
