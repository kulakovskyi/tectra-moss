import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { TxTree, TxTreeNodeTemplate } from '@tectra-ng/ui/tree';
import { AuditChange } from '@moss-api/audit-log';
import { AUDIT_LOG_SCOPE } from '../../data/audit-log-scope.data';
import { toChangeNodes } from '../../functions/to-change-nodes';
import { AuditChangeValueComponent } from '../audit-change-value/audit-change-value.component';

@Component({
  selector: 'moss-audit-change-tree',
  imports: [TranslocoDirective, TxIcon, TxTree, TxTreeNodeTemplate, AuditChangeValueComponent],
  templateUrl: './audit-change-tree.component.html',
  styleUrl: './audit-change-tree.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuditChangeTreeComponent {
  private fieldLabels = translateObjectSignal('fields', {}, AUDIT_LOG_SCOPE);

  readonly changes = input.required<AuditChange[]>();
  readonly ip = input.required<string>();

  protected readonly nodes = computed(() => toChangeNodes(this.changes(), this.fieldLabels()));
}
