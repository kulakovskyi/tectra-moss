import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxIcon } from '@tectra-ng/icons';
import { TxButton } from '@tectra-ng/ui/button';
import { TxFileUpload, TxFileUploadHandlerEvent } from '@tectra-ng/ui/file-upload';
import { TxGalleria, TxGalleriaImage } from '@tectra-ng/ui/galleria';
import { TxImage } from '@tectra-ng/ui/image';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { TxFileSizePipe } from '@tectra-ng/utils/file';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';
import { ContactFile } from '@moss-api/contacts';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import {
  CONTACT_DETAIL_SKELETON_ROWS,
  CONTACT_FILE_ACCEPT,
  CONTACT_FILE_IMAGE_PT,
  CONTACT_FILE_MAX_SIZE,
} from '../../data/contact-detail.data';
import { toFileTiles } from '../../functions/to-file-tiles';

@Component({
  selector: 'moss-contact-files',
  imports: [
    TranslocoDirective,
    TxEmptyState,
    TxIcon,
    TxButton,
    TxFileUpload,
    TxGalleria,
    TxImage,
    TxMessage,
    TxMessageActions,
    TxSkeleton,
    TxFileSizePipe,
    TxRelativeTimePipe,
    ErrorMessagePipe,
  ],
  templateUrl: './contact-files.component.html',
  styleUrl: './contact-files.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactFilesComponent {
  protected readonly accept = CONTACT_FILE_ACCEPT;
  protected readonly maxFileSize = CONTACT_FILE_MAX_SIZE;
  protected readonly imagePt = CONTACT_FILE_IMAGE_PT;
  protected readonly skeletonRows = CONTACT_DETAIL_SKELETON_ROWS;

  readonly files = input<ContactFile[]>();
  readonly images = input<TxGalleriaImage[]>([]);
  readonly error = input<unknown>();
  readonly deletingId = input<string | null>(null);

  readonly uploadRequested = output<TxFileUploadHandlerEvent>();
  readonly deleted = output<ContactFile>();
  readonly retried = output();

  protected readonly tiles = computed(() => toFileTiles(this.files() ?? []));
  protected readonly isGalleryOpen = signal(false);
  protected readonly galleryIndex = signal(0);

  openGallery(index: number): void {
    this.galleryIndex.set(index);
    this.isGalleryOpen.set(true);
  }
}
