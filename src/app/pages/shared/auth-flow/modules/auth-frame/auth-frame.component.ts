import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TxMascotState, TxMascot } from '@tectra-ng/blocks/mascot';
import { TxCard } from '@tectra-ng/ui/card';

@Component({
  selector: 'moss-auth-frame',
  imports: [TxMascot, TxCard],
  templateUrl: './auth-frame.component.html',
  styleUrl: './auth-frame.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthFrameComponent {
  readonly heading = input.required<string>();
  readonly subtitle = input<string>();
  readonly mascotState = input<TxMascotState>('idle');
}
