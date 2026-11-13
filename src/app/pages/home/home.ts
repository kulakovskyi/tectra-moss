import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxMascot } from '@tectra-ng/blocks/mascot';
import { TxButton } from '@tectra-ng/ui/button';
import { TxTag } from '@tectra-ng/ui/tag';

@Component({
  selector: 'moss-home',
  imports: [TxMascot, TxButton, TxTag],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'moss-home' },
})
export class Home {}
