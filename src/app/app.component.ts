import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TxNetworkStatus } from '@tectra-ng/blocks/network-status';
import { TxToast } from '@tectra-ng/ui/toast';

@Component({
  selector: 'moss-root',
  imports: [RouterOutlet, TxToast, TxNetworkStatus],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {}
