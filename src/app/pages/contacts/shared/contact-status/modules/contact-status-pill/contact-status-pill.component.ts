import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxPill } from '@tectra-ng/ui/pill';
import { ContactStatus } from '@moss-api/contacts';
import { CONTACT_STATUS_TONES } from '../../data/contact-status.data';
import { provideContactStatusScope } from '../../providers/transloco.provider';

@Component({
  selector: 'moss-contact-status-pill',
  imports: [TranslocoDirective, TxPill],
  providers: [provideContactStatusScope()],
  templateUrl: './contact-status-pill.component.html',
  styleUrl: './contact-status-pill.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactStatusPillComponent {
  readonly status = input.required<ContactStatus>();

  protected readonly tone = computed(() => CONTACT_STATUS_TONES[this.status()]);
}
