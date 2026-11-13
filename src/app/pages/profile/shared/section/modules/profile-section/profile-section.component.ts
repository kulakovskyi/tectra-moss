import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'moss-profile-section',
  templateUrl: './profile-section.component.html',
  styleUrl: './profile-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfileSectionComponent {
  readonly heading = input.required<string>();
  readonly description = input<string>();
}
