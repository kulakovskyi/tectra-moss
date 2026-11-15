import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TranslocoDirective, TranslocoService } from '@jsverse/transloco';
import { TxButton } from '@tectra-ng/ui/button';
import { TxMessage } from '@tectra-ng/ui/message';
import { TxCopy } from '@tectra-ng/utils/clipboard';
import { downloadBlob } from '@tectra-ng/utils/file';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import { SECURITY_BACKUP_CODES_FILE } from '../../data/profile-security.data';

@Component({
  selector: 'moss-security-backup-codes',
  imports: [TranslocoDirective, TxButton, TxMessage, TxCopy],
  templateUrl: './security-backup-codes.component.html',
  styleUrl: './security-backup-codes.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SecurityBackupCodesComponent {
  private document = inject(DOCUMENT);
  private translocoService = inject(TranslocoService);

  readonly codes = input.required<string[]>();
  readonly email = input('');

  protected readonly allCodes = computed(() => this.codes().join('\n'));

  downloadCodes(): void {
    const title = this.translocoService.translate(
      `${MossTranslationScope.ProfileSecurity}.codes.fileTitle`,
      { email: this.email() },
    );
    const text = `${title}\n\n${this.allCodes()}\n`;
    downloadBlob(
      new Blob([text], { type: 'text/plain;charset=utf-8' }),
      SECURITY_BACKUP_CODES_FILE,
      this.document,
    );
  }
}
