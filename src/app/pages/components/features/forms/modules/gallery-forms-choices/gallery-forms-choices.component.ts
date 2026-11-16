import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxCheckbox, TxCheckboxGroup } from '@tectra-ng/ui/checkbox';
import { TxField } from '@tectra-ng/ui/field';
import { TxRadioButton, TxRadioGroup } from '@tectra-ng/ui/radio-button';
import { TxToggleButton } from '@tectra-ng/ui/toggle-button';
import { TxToggleSwitch } from '@tectra-ng/ui/toggle-switch';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import { GALLERY_FORMS_CHANNELS, GALLERY_FORMS_PLANS } from '../../data/gallery-forms.data';

@Component({
  selector: 'moss-gallery-forms-choices',
  imports: [
    FormsModule,
    TranslocoDirective,
    TxCheckbox,
    TxCheckboxGroup,
    TxField,
    TxRadioButton,
    TxRadioGroup,
    TxToggleButton,
    TxToggleSwitch,
    GallerySectionComponent,
  ],
  templateUrl: './gallery-forms-choices.component.html',
  styleUrl: './gallery-forms-choices.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryFormsChoicesComponent {
  protected readonly channels = GALLERY_FORMS_CHANNELS;
  protected readonly plans = GALLERY_FORMS_PLANS;

  protected readonly agreed = signal(true);
  protected readonly digest = signal(false);
  protected readonly isPartial = signal(true);
  protected readonly selectedChannels = signal<string[]>(['email', 'chat']);
  protected readonly frequency = signal('weekly');
  protected readonly plan = signal('team');
  protected readonly autoAssign = signal(true);
  protected readonly quietHours = signal(false);
  protected readonly bold = signal(true);
  protected readonly pinned = signal(false);
  protected readonly following = signal(true);
}
