import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxAppFooter } from '@tectra-ng/blocks/app-footer';
import { provideNotAuthScope } from '../../providers/transloco.provider';

@Component({
  selector: 'moss-not-auth-footer',
  imports: [TranslocoDirective, TxAppFooter],
  providers: [provideNotAuthScope()],
  templateUrl: './not-auth-footer.component.html',
  styleUrl: './not-auth-footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotAuthFooterComponent {}
