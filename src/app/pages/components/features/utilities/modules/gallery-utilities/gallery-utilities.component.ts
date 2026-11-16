import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { UTILITIES_FAMILIES } from '../../data/gallery-utilities.data';
import { scrollToFragmentOnLoad } from '../../functions/scroll-to-fragment';
import { provideGalleryUtilitiesScope } from '../../providers/transloco.provider';
import { UtilitiesDomComponent } from '../utilities-dom/utilities-dom.component';
import { UtilitiesFormatComponent } from '../utilities-format/utilities-format.component';
import { UtilitiesTimeComponent } from '../utilities-time/utilities-time.component';
import { UtilitiesFormsComponent } from '../utilities-forms/utilities-forms.component';

@Component({
  selector: 'moss-gallery-utilities',
  imports: [
    RouterLink,
    TranslocoDirective,
    TxButton,
    TxPageHeader,
    UtilitiesDomComponent,
    UtilitiesFormatComponent,
    UtilitiesTimeComponent,
    UtilitiesFormsComponent,
  ],
  providers: [provideGalleryUtilitiesScope()],
  templateUrl: './gallery-utilities.component.html',
  styleUrl: './gallery-utilities.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryUtilitiesComponent {
  private readonly fragmentScroll = scrollToFragmentOnLoad();

  protected readonly families = UTILITIES_FAMILIES;
}
