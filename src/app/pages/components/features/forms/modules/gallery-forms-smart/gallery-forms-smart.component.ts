import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxChipsInput } from '@tectra-ng/ui/chips-input';
import { TxEmailSuggestion } from '@tectra-ng/ui/email-suggestion';
import { TxField } from '@tectra-ng/ui/field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxListInput } from '@tectra-ng/ui/list-input';
import { TxMentionItem, TxMentionTextarea } from '@tectra-ng/ui/mention-textarea';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import {
  GALLERY_FORMS_DOMAINS,
  GALLERY_FORMS_EMAIL_PATTERN,
  GALLERY_FORMS_PEOPLE,
} from '../../data/gallery-forms.data';

@Component({
  selector: 'moss-gallery-forms-smart',
  imports: [
    FormsModule,
    TranslocoDirective,
    TxChipsInput,
    TxEmailSuggestion,
    TxField,
    TxInput,
    TxListInput,
    TxMentionTextarea,
    GallerySectionComponent,
  ],
  templateUrl: './gallery-forms-smart.component.html',
  styleUrl: './gallery-forms-smart.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryFormsSmartComponent {
  protected readonly emailPattern = GALLERY_FORMS_EMAIL_PATTERN;
  protected readonly mentionPeople: TxMentionItem[] = GALLERY_FORMS_PEOPLE.map((person) => ({
    label: person.label,
    value: person.value,
    description: person.company,
  }));

  protected readonly keywords = signal<string[]>(['renewal', 'q4']);
  protected readonly recipients = signal<string[]>([]);
  protected readonly comment = signal('');
  protected readonly mentioned = signal<string[]>([]);
  protected readonly mentionedNames = computed(() =>
    this.mentionPeople
      .filter((person) => this.mentioned().includes(person.value))
      .map((person) => person.label)
      .join(', '),
  );
  protected readonly email = signal('olivia@gmial.com');
  protected readonly domainsText = signal(GALLERY_FORMS_DOMAINS);
}
