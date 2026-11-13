import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TxToast } from '@tectra-ng/ui/toast';

@Component({
  selector: 'moss-root',
  imports: [RouterOutlet, TxToast],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {}
