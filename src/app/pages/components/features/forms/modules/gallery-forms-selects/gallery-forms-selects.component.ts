import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxAutocomplete } from '@tectra-ng/ui/autocomplete';
import { TxCascadeSelect } from '@tectra-ng/ui/cascade-select';
import { TxCountrySelect } from '@tectra-ng/ui/country-select';
import { TxField } from '@tectra-ng/ui/field';
import { TxListbox } from '@tectra-ng/ui/listbox';
import { TxMultiselect } from '@tectra-ng/ui/multiselect';
import { TxSelect } from '@tectra-ng/ui/select';
import { TxTreeSelect } from '@tectra-ng/ui/tree-select';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import {
  GALLERY_FORMS_CHANNELS,
  GALLERY_FORMS_COMPANIES,
  GALLERY_FORMS_DEPARTMENTS,
  GALLERY_FORMS_PEOPLE,
  GALLERY_FORMS_PLACES,
  GALLERY_FORMS_STAGES,
  GALLERY_FORMS_TAGS,
  GALLERY_FORMS_TEAMS,
} from '../../data/gallery-forms.data';
import { GALLERY_FORMS_SCOPE } from '../../data/gallery-forms-scope.data';
import { toGalleryFormsOptions } from '../../functions/to-gallery-forms-options';
import { toGalleryFormsTree } from '../../functions/to-gallery-forms-tree';
import { GalleryFormsGroupedOption } from '../../types/gallery-forms.interface';

@Component({
  selector: 'moss-gallery-forms-selects',
  imports: [
    FormsModule,
    TranslocoDirective,
    TxAutocomplete,
    TxCascadeSelect,
    TxCountrySelect,
    TxField,
    TxListbox,
    TxMultiselect,
    TxSelect,
    TxTreeSelect,
    GallerySectionComponent,
  ],
  templateUrl: './gallery-forms-selects.component.html',
  styleUrl: './gallery-forms-selects.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryFormsSelectsComponent {
  private optionTexts = translateObjectSignal('options', {}, GALLERY_FORMS_SCOPE);

  protected readonly people = GALLERY_FORMS_PEOPLE;
  protected readonly companies = GALLERY_FORMS_COMPANIES;

  protected readonly stageOptions = computed(() =>
    toGalleryFormsOptions(GALLERY_FORMS_STAGES, this.optionTexts()?.['stages']),
  );
  protected readonly tagOptions = computed(() =>
    toGalleryFormsOptions(GALLERY_FORMS_TAGS, this.optionTexts()?.['tags']),
  );
  protected readonly channelOptions = computed(() =>
    toGalleryFormsOptions(GALLERY_FORMS_CHANNELS, this.optionTexts()?.['channels']),
  );
  protected readonly teamGroups = computed<GalleryFormsGroupedOption[]>(() =>
    GALLERY_FORMS_TEAMS.map((team) => ({
      label: this.optionTexts()?.['teams']?.[team] ?? team,
      items: GALLERY_FORMS_PEOPLE.filter((person) => person.team === team),
    })),
  );
  protected readonly places = computed(() =>
    toGalleryFormsTree(GALLERY_FORMS_PLACES, this.optionTexts()?.['places']),
  );
  protected readonly departments = computed(() =>
    toGalleryFormsTree(GALLERY_FORMS_DEPARTMENTS, this.optionTexts()?.['departments']),
  );

  protected readonly owner = signal<string | null>('olivia');
  protected readonly stage = signal<string | null>('proposal');
  protected readonly assignee = signal<string | null>(null);
  protected readonly tags = signal<string[]>(['enterprise', 'renewal']);
  protected readonly tagsCompact = signal<string[]>(['partner', 'upsell', 'trial']);
  protected readonly company = signal<string | null>(null);
  protected readonly accounts = signal<string[]>(['Globex']);
  protected readonly office = signal<string | null>('kyiv');
  protected readonly department = signal<string | null>('sales');
  protected readonly departmentList = signal<string[]>(['sales', 'design']);
  protected readonly listStage = signal<string | null>('qualified');
  protected readonly listChannels = signal<string[]>(['email', 'chat']);
  protected readonly country = signal<string | null>('US');
  protected readonly markets = signal<string[]>(['DE', 'UA', 'CA']);
}
