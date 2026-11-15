import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxCard } from '@tectra-ng/ui/card';
import { TxTag } from '@tectra-ng/ui/tag';
import { TxTree, TxTreeNode, TxTreeNodeTemplate, TxTreeSelection } from '@tectra-ng/ui/tree';
import { HelpCategory } from '@moss-api/help-center';
import { findHelpNode } from '../../functions/find-help-node';

@Component({
  selector: 'moss-help-categories',
  imports: [TranslocoDirective, TxCard, TxTag, TxTree, TxTreeNodeTemplate],
  templateUrl: './help-categories.component.html',
  styleUrl: './help-categories.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HelpCategoriesComponent {
  readonly nodes = input.required<TxTreeNode<HelpCategory>[]>();
  readonly selectedKey = input.required<string>();
  readonly expandedKeys = input<string[]>([]);

  readonly selected = output<string>();

  protected readonly selection = computed(() => findHelpNode(this.nodes(), this.selectedKey()));

  selectNode(selection: TxTreeSelection<HelpCategory>): void {
    const node = Array.isArray(selection) ? selection[0] : selection;
    if (node) {
      this.selected.emit(node.key);
    }
  }
}
