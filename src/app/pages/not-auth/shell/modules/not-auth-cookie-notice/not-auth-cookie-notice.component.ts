import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxCookieNotice } from '@tectra-ng/blocks/cookie-notice';
import { provideNotAuthScope } from '../../providers/transloco.provider';

@Component({
  selector: 'moss-not-auth-cookie-notice',
  imports: [TranslocoDirective, TxCookieNotice],
  providers: [provideNotAuthScope()],
  templateUrl: './not-auth-cookie-notice.component.html',
  styleUrl: './not-auth-cookie-notice.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotAuthCookieNoticeComponent {}
