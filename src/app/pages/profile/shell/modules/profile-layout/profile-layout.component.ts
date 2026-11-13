import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProfileAsideComponent } from '../profile-aside/profile-aside.component';

@Component({
  selector: 'moss-profile-layout',
  imports: [RouterOutlet, ProfileAsideComponent],
  templateUrl: './profile-layout.component.html',
  styleUrl: './profile-layout.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfileLayoutComponent {}
