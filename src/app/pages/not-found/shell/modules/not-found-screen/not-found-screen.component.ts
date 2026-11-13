import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { StatusPageComponent } from '@moss-pages/shared/status-page';
import { provideNotFoundScope } from '../../providers/transloco.provider';

@Component({
  selector: 'moss-not-found-screen',
  imports: [TranslocoDirective, StatusPageComponent],
  providers: [provideNotFoundScope()],
  templateUrl: './not-found-screen.component.html',
  styleUrl: './not-found-screen.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundScreenComponent {
  private router = inject(Router);

  protected readonly path = this.router.url;
}
