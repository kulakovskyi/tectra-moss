import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective, TranslocoService } from '@jsverse/transloco';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxToastService } from '@tectra-ng/ui/toast';
import { TxTab, TxTabList, TxTabValue, TxTabs } from '@tectra-ng/ui/tabs';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import { GALLERY_FORMS_GROUPS } from '../../data/gallery-forms.data';
import { provideGalleryFormsScope } from '../../providers/transloco.provider';
import { GalleryFormsChoicesComponent } from '../gallery-forms-choices/gallery-forms-choices.component';
import { GalleryFormsInputsComponent } from '../gallery-forms-inputs/gallery-forms-inputs.component';
import { GalleryFormsLayoutComponent } from '../gallery-forms-layout/gallery-forms-layout.component';
import { GalleryFormsLiveComponent } from '../gallery-forms-live/gallery-forms-live.component';
import { GalleryFormsPickersComponent } from '../gallery-forms-pickers/gallery-forms-pickers.component';
import { GalleryFormsSelectsComponent } from '../gallery-forms-selects/gallery-forms-selects.component';
import { GalleryFormsSmartComponent } from '../gallery-forms-smart/gallery-forms-smart.component';

@Component({
  selector: 'moss-gallery-forms',
  imports: [
    TxTabs,
    TxTabList,
    TxTab,
    RouterLink,
    TranslocoDirective,
    TxPageHeader,
    GalleryFormsInputsComponent,
    GalleryFormsSelectsComponent,
    GalleryFormsPickersComponent,
    GalleryFormsChoicesComponent,
    GalleryFormsSmartComponent,
    GalleryFormsLayoutComponent,
    GalleryFormsLiveComponent,
  ],
  providers: [provideGalleryFormsScope()],
  templateUrl: './gallery-forms.component.html',
  styleUrl: './gallery-forms.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryFormsComponent {
  private txToastService = inject(TxToastService);
  private translocoService = inject(TranslocoService);

  protected readonly activeAnchor = signal<TxTabValue | undefined>(undefined);

  protected readonly groups = GALLERY_FORMS_GROUPS;

  announceInvite(name: string): void {
    this.txToastService.success(
      this.translocoService.translate(`${MossTranslationScope.GalleryForms}.live.sent`, { name }),
    );
  }
}
