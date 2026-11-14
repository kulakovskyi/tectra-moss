import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxCookieNotice } from '@tectra-ng/blocks/cookie-notice';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import { TxPill } from '@tectra-ng/ui/pill';
import { MossNetworkService } from '@moss-pages/shared/network';
import { COOKIE_PREVIEW_NAME, NETWORK_STATE_TONES } from '../../data/system-notices.data';
import { provideSystemNoticesScope } from '../../providers/transloco.provider';

@Component({
  selector: 'moss-system-notices-page',
  imports: [TranslocoDirective, TxCookieNotice, TxPageHeader, TxButton, TxCard, TxPill],
  providers: [provideSystemNoticesScope()],
  templateUrl: './system-notices-page.component.html',
  styleUrl: './system-notices-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SystemNoticesPageComponent {
  private mossNetworkService = inject(MossNetworkService);

  protected readonly cookiePreviewName = COOKIE_PREVIEW_NAME;
  protected readonly networkState = this.mossNetworkService.status;
  protected readonly networkTone = computed(() => NETWORK_STATE_TONES[this.networkState()]);
  protected readonly isOffline = computed(() => this.networkState() === 'offline');
  protected readonly isCookieNoticeShown = signal(false);

  simulateOffline(): void {
    this.mossNetworkService.simulateOffline();
  }

  simulateOnline(): void {
    this.mossNetworkService.simulateOnline();
  }

  showCookieNotice(): void {
    this.isCookieNoticeShown.set(true);
  }

  hideCookieNotice(): void {
    this.isCookieNoticeShown.set(false);
  }
}
