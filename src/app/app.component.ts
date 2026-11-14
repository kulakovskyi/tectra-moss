import { ChangeDetectionStrategy, Component, inject, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TxNetworkStatus } from '@tectra-ng/blocks/network-status';
import { TxToast } from '@tectra-ng/ui/toast';
import { MossNetworkService } from '@moss-pages/shared/network';

@Component({
  selector: 'moss-root',
  imports: [RouterOutlet, TxToast, TxNetworkStatus],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  private mossNetworkService = inject(MossNetworkService);

  private readonly networkStatus = viewChild(TxNetworkStatus);

  constructor() {
    this.mossNetworkService.connectNetworkStatus(this.networkStatus);
  }
}
