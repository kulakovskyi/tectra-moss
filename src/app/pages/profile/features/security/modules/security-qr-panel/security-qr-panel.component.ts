import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxQrCode } from '@tectra-ng/blocks/qr-code';
import { SECURITY_QR_SIZE } from '../../data/profile-security.data';

@Component({
  selector: 'moss-security-qr-panel',
  imports: [TranslocoDirective, TxQrCode],
  templateUrl: './security-qr-panel.component.html',
  styleUrl: './security-qr-panel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SecurityQrPanelComponent {
  readonly uri = input.required<string>();

  protected readonly size = SECURITY_QR_SIZE;
}
