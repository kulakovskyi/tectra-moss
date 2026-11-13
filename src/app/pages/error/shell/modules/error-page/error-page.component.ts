import { ChangeDetectionStrategy, Component, DOCUMENT, inject, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxButton } from '@tectra-ng/ui/button';
import { StatusPageComponent } from '@moss-pages/shared/status-page';
import { provideErrorPageScope } from '../../providers/transloco.provider';

@Component({
  selector: 'moss-error-page',
  imports: [TranslocoDirective, TxButton, StatusPageComponent],
  providers: [provideErrorPageScope()],
  templateUrl: './error-page.component.html',
  styleUrl: './error-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ErrorPageComponent {
  private document = inject(DOCUMENT);

  readonly from = input<string>();

  tryAgain(): void {
    this.document.location.assign(this.from() || '/');
  }
}
