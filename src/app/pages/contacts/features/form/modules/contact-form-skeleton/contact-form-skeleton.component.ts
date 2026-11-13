import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { CONTACT_FORM_SKELETON_SECTIONS } from '../../data/contact-form.data';

@Component({
  selector: 'moss-contact-form-skeleton',
  imports: [TxSkeleton],
  templateUrl: './contact-form-skeleton.component.html',
  styleUrl: './contact-form-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class ContactFormSkeletonComponent {
  protected readonly sections = CONTACT_FORM_SKELETON_SECTIONS;
}
