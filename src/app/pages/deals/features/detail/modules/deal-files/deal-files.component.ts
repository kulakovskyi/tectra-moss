import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxIcon } from '@tectra-ng/icons';
import { TxButton } from '@tectra-ng/ui/button';
import { TxFileUpload, TxFileUploadHandlerEvent } from '@tectra-ng/ui/file-upload';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { TxFileSizePipe } from '@tectra-ng/utils/file';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import {
  DEAL_DETAIL_SKELETON_ROWS,
  DEAL_FILE_ACCEPT,
  DEAL_FILE_MAX_SIZE,
} from '../../data/deal-detail.data';
import { DealFileRow } from '../../types/deal-file-row.interface';

@Component({
  selector: 'moss-deal-files',
  imports: [
    TranslocoDirective,
    TxEmptyState,
    TxIcon,
    TxButton,
    TxFileUpload,
    TxMessage,
    TxMessageActions,
    TxSkeleton,
    TxFileSizePipe,
    TxRelativeTimePipe,
    ErrorMessagePipe,
  ],
  templateUrl: './deal-files.component.html',
  styleUrl: './deal-files.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DealFilesComponent {
  protected readonly accept = DEAL_FILE_ACCEPT;
  protected readonly maxFileSize = DEAL_FILE_MAX_SIZE;
  protected readonly skeletonRows = DEAL_DETAIL_SKELETON_ROWS;

  readonly files = input<DealFileRow[]>();
  readonly error = input<unknown>();
  readonly deletingId = input<string | null>(null);

  readonly uploadRequested = output<TxFileUploadHandlerEvent>();
  readonly deleted = output<DealFileRow>();
  readonly retried = output();
}
