import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxImage } from '@tectra-ng/ui/image';
import { TX_DATE_FORMATS, TxDatePipe } from '@tectra-ng/utils/date';
import { WorkspaceDateFormat } from '@moss-api/settings';
import {
  WORKSPACE_LETTERHEAD_LOGO_SIZE,
  WORKSPACE_SAMPLE_AMOUNT,
} from '../../data/settings-workspace.data';

@Component({
  selector: 'moss-workspace-letterhead',
  imports: [TranslocoDirective, TxAmount, TxAvatar, TxImage, TxDatePipe],
  templateUrl: './workspace-letterhead.component.html',
  styleUrl: './workspace-letterhead.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorkspaceLetterheadComponent {
  readonly name = input.required<string>();
  readonly legalName = input.required<string>();
  readonly logo = input.required<string | null>();
  readonly brandColor = input.required<string | null>();
  readonly website = input.required<string>();
  readonly supportEmail = input.required<string>();
  readonly timeZone = input.required<string>();
  readonly currency = input.required<string>();
  readonly dateFormat = input.required<WorkspaceDateFormat>();
  readonly date = input.required<Date>();

  protected readonly logoSize = WORKSPACE_LETTERHEAD_LOGO_SIZE;
  protected readonly amount = WORKSPACE_SAMPLE_AMOUNT;
  protected readonly TX_DATE_FORMATS = TX_DATE_FORMATS;
}
