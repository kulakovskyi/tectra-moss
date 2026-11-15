import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxButton } from '@tectra-ng/ui/button';
import { TxField } from '@tectra-ng/ui/field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxInputGroup } from '@tectra-ng/ui/input-group';
import { TxTooltip } from '@tectra-ng/ui/tooltip';
import { TxCopy } from '@tectra-ng/utils/clipboard';
import { TwoFactorSetup } from '@moss-api/account';
import { SECURITY_SCAN_GUIDE, SECURITY_SECRET_GROUP } from '../../data/profile-security.data';

@Component({
  selector: 'moss-security-scan-step',
  imports: [TranslocoDirective, TxButton, TxField, TxInput, TxInputGroup, TxTooltip, TxCopy],
  templateUrl: './security-scan-step.component.html',
  styleUrl: './security-scan-step.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SecurityScanStepComponent {
  readonly setup = input.required<TwoFactorSetup>();

  protected readonly guide = SECURITY_SCAN_GUIDE;
  protected readonly formattedSecret = computed(
    () =>
      this.setup()
        .secret.match(new RegExp(`.{1,${SECURITY_SECRET_GROUP}}`, 'g'))
        ?.join(' ') ?? '',
  );
}
