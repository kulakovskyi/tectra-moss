import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxCookieNotice } from '@tectra-ng/blocks/cookie-notice';
import { TxNetworkService } from '@tectra-ng/blocks/network-status';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import { TxPill } from '@tectra-ng/ui/pill';
import { MockFailures, MockSpeed } from '@moss-api/shared/http';
import { NETWORK_STATE_TONES } from '../../data/system-notices.data';
import { provideSystemNoticesScope } from '../../providers/transloco.provider';
import { DemoStatesService } from '../../services/demo-states.service';
import { DemoApiStatesComponent } from '../demo-api-states/demo-api-states.component';

@Component({
  selector: 'moss-system-notices-page',
  imports: [
    TranslocoDirective,
    TxCookieNotice,
    TxPageHeader,
    TxButton,
    TxCard,
    TxPill,
    DemoApiStatesComponent,
  ],
  providers: [provideSystemNoticesScope(), DemoStatesService],
  templateUrl: './system-notices-page.component.html',
  styleUrl: './system-notices-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SystemNoticesPageComponent {
  private txNetworkService = inject(TxNetworkService);
  private demoStatesService = inject(DemoStatesService);

  protected readonly networkState = this.txNetworkService.status;
  protected readonly networkTone = computed(() => NETWORK_STATE_TONES[this.networkState()]);
  protected readonly isOffline = computed(() => this.networkState() === 'offline');
  protected readonly isCookieNoticeShown = signal(false);
  protected readonly behaviour = this.demoStatesService.behaviour;
  protected readonly isBehaviourChanged = this.demoStatesService.isChanged;

  changeApiSpeed(speed: MockSpeed): void {
    this.demoStatesService.changeApiSpeed(speed);
  }

  changeApiFailures(failures: MockFailures): void {
    this.demoStatesService.changeApiFailures(failures);
  }

  changeEmptyData(empty: boolean): void {
    this.demoStatesService.changeEmptyData(empty);
  }

  resetApiBehaviour(): void {
    this.demoStatesService.resetApiBehaviour();
  }

  reloadApp(): void {
    this.demoStatesService.reloadApp();
  }

  reloadWithApiDown(): void {
    this.demoStatesService.reloadWithApiDown();
  }

  simulateOffline(): void {
    this.txNetworkService.markOffline();
  }

  simulateOnline(): void {
    this.txNetworkService.markOnline();
  }

  showCookieNotice(): void {
    this.isCookieNoticeShown.set(true);
  }

  hideCookieNotice(): void {
    this.isCookieNoticeShown.set(false);
  }
}
