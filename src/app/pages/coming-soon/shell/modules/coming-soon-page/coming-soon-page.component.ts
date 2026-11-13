import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxMascot } from '@tectra-ng/blocks/mascot';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import { TxTag } from '@tectra-ng/ui/tag';
import { provideComingSoonScope } from '../../providers/transloco.provider';

@Component({
  selector: 'moss-coming-soon-page',
  imports: [RouterLink, TranslocoDirective, TxMascot, TxPageHeader, TxButton, TxCard, TxTag],
  providers: [provideComingSoonScope()],
  templateUrl: './coming-soon-page.component.html',
  styleUrl: './coming-soon-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ComingSoonPageComponent {
  readonly section = input.required<string>();
}
