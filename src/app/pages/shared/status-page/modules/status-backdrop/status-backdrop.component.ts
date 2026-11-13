import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'moss-status-backdrop',
  templateUrl: './status-backdrop.component.html',
  styleUrl: './status-backdrop.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class StatusBackdropComponent {}
