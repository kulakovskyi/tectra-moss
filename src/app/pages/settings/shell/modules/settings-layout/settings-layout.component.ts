import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SettingsAsideComponent } from '../settings-aside/settings-aside.component';

@Component({
  selector: 'moss-settings-layout',
  imports: [RouterOutlet, SettingsAsideComponent],
  templateUrl: './settings-layout.component.html',
  styleUrl: './settings-layout.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsLayoutComponent {}
