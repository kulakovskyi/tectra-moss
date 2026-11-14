import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NotAuthCookieNoticeComponent } from '../not-auth-cookie-notice/not-auth-cookie-notice.component';
import { NotAuthFooterComponent } from '../not-auth-footer/not-auth-footer.component';
import { NotAuthTopBarComponent } from '../not-auth-top-bar/not-auth-top-bar.component';

@Component({
  selector: 'moss-not-auth-layout',
  imports: [
    RouterOutlet,
    NotAuthTopBarComponent,
    NotAuthFooterComponent,
    NotAuthCookieNoticeComponent,
  ],
  templateUrl: './not-auth-layout.component.html',
  styleUrl: './not-auth-layout.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotAuthLayoutComponent {}
