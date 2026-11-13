import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { StatusPageComponent } from '@moss-pages/shared/status-page';
import { provideForbiddenScope } from '../../providers/transloco.provider';

@Component({
  selector: 'moss-forbidden-screen',
  imports: [TranslocoDirective, StatusPageComponent],
  providers: [provideForbiddenScope()],
  templateUrl: './forbidden-screen.component.html',
  styleUrl: './forbidden-screen.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ForbiddenScreenComponent {}
