import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TxAvatar, TxAvatarSize } from '@tectra-ng/ui/avatar';

@Component({
  selector: 'moss-company-logo',
  imports: [TxAvatar],
  templateUrl: './company-logo.component.html',
  styleUrl: './company-logo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class CompanyLogoComponent {
  readonly name = input.required<string>();
  readonly size = input<TxAvatarSize>('large');
}
