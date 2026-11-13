import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxMascot, TxMascotState } from '@tectra-ng/blocks/mascot';
import { TxButton } from '@tectra-ng/ui/button';
import { TxGoBack } from '@tectra-ng/utils/go-back';
import { provideStatusPageScope } from '../../providers/transloco.provider';
import { StatusGlyph } from '../../types/status-glyph.interface';
import { StatusBackdropComponent } from '../status-backdrop/status-backdrop.component';

@Component({
  selector: 'moss-status-page',
  imports: [RouterLink, TranslocoDirective, TxMascot, TxButton, TxGoBack, StatusBackdropComponent],
  providers: [provideStatusPageScope()],
  templateUrl: './status-page.component.html',
  styleUrl: './status-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatusPageComponent {
  readonly title = input.required<string>();
  readonly text = input('');
  readonly code = input('');
  readonly path = input('');
  readonly mascotState = input<TxMascotState>('idle');

  protected readonly glyphs = computed<StatusGlyph[]>(() =>
    this.code()
      .split('')
      .map((char) => ({ char, isMascot: char === '0' })),
  );
}
