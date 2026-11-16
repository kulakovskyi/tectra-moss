import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxButton } from '@tectra-ng/ui/button';
import { TxIcon } from '@tectra-ng/icons';
import { TxProgressBar } from '@tectra-ng/ui/progress-bar';
import { TxTableCell, TxTableColumn } from '@tectra-ng/ui/table';
import {
  TxTree,
  TxTreeNode,
  TxTreeNodeDropEvent,
  TxTreeNodeEvent,
  TxTreeSelection,
} from '@tectra-ng/ui/tree';
import { TxTreeTable, TxTreeTableNode } from '@tectra-ng/ui/tree-table';
import { timer } from 'rxjs';
import { GALLERY_DATA_SCOPE } from '../../data/gallery-data-scope.data';
import {
  GALLERY_BOARD_DEALS,
  GALLERY_BOARD_STAGES,
  GALLERY_LAZY_DELAY_MS,
  GALLERY_LAZY_FOLDERS,
  GALLERY_REVENUE_COLUMNS,
  GALLERY_REVENUE_EXPANDED,
  GALLERY_REVENUE_TREE,
  GALLERY_TREE_EXPANDED,
  GALLERY_TREE_GROUPS,
} from '../../data/gallery-data-tree.data';
import { GalleryBoard } from '../../types/gallery-board.type';
import { GalleryRevenueRow } from '../../types/gallery-revenue-row.interface';

@Component({
  selector: 'moss-gallery-data-trees',
  imports: [
    TranslocoDirective,
    TxAmount,
    TxAvatar,
    TxButton,
    TxIcon,
    TxProgressBar,
    TxTableCell,
    TxTree,
    TxTreeTable,
    GallerySectionComponent,
  ],
  templateUrl: './gallery-data-trees.component.html',
  styleUrl: './gallery-data-trees.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryDataTreesComponent {
  private destroyRef = inject(DestroyRef);
  private columnHeaders = translateObjectSignal('columns', {}, GALLERY_DATA_SCOPE);
  private regionLabels = translateObjectSignal('regions', {}, GALLERY_DATA_SCOPE);
  private folderLabels = translateObjectSignal('tree.folders', {}, GALLERY_DATA_SCOPE);
  private stageLabels = translateObjectSignal('stages', {}, GALLERY_DATA_SCOPE);
  private readonly loadedFolders = signal<string[]>([]);
  private readonly loadingFolders = signal<string[]>([]);
  private readonly board = signal<GalleryBoard>(GALLERY_BOARD_DEALS);

  protected readonly revenue = GALLERY_REVENUE_TREE;
  protected readonly revenueRows = GALLERY_REVENUE_TREE.map((node) => node.data);
  protected readonly revenueExpanded = signal<unknown[]>(GALLERY_REVENUE_EXPANDED);
  protected readonly revenueSelection = signal<
    TxTreeTableNode<GalleryRevenueRow> | TxTreeTableNode<GalleryRevenueRow>[] | null
  >([]);
  protected readonly treeExpanded = GALLERY_TREE_EXPANDED;
  protected readonly boardStages = GALLERY_BOARD_STAGES;
  protected readonly singleSelection = signal<TxTreeSelection>(null);
  protected readonly multipleSelection = signal<TxTreeSelection>([]);
  protected readonly checkboxSelection = signal<TxTreeSelection>([]);
  protected readonly movedDeal = signal<string | null>(null);

  protected readonly revenueColumns = computed<TxTableColumn[]>(() => {
    const headers = this.columnHeaders();
    return GALLERY_REVENUE_COLUMNS.map((column) => ({
      ...column,
      header: headers?.[column.field] ?? '',
    }));
  });
  protected readonly revenueChecked = computed(() => {
    const selection = this.revenueSelection();
    return Array.isArray(selection) ? selection.length : selection ? 1 : 0;
  });
  protected readonly accountNodes = computed<TxTreeNode[]>(() => {
    const regions = this.regionLabels();
    return GALLERY_TREE_GROUPS.map((group) => ({
      key: group.key,
      label: regions?.[group.key] ?? '',
      icon: 'globe',
      children: group.companies.map((company) => ({
        key: `${group.key}/${company}`,
        label: company,
        icon: 'building',
      })),
    }));
  });
  protected readonly singleLabel = computed(() => this.selectionLabels(this.singleSelection()));
  protected readonly multipleLabel = computed(() => this.selectionLabels(this.multipleSelection()));
  protected readonly checkboxCount = computed(() => {
    const selection = this.checkboxSelection();
    return Array.isArray(selection) ? selection.length : selection ? 1 : 0;
  });
  protected readonly folderNodes = computed<TxTreeNode[]>(() => {
    const labels = this.folderLabels();
    const loaded = this.loadedFolders();
    const loading = this.loadingFolders();
    return GALLERY_LAZY_FOLDERS.map((folder) => ({
      key: folder.key,
      label: labels?.[folder.key] ?? '',
      icon: 'folder',
      expandedIcon: 'folder-open',
      leaf: false,
      loading: loading.includes(folder.key),
      children: loaded.includes(folder.key)
        ? folder.files.map((file) => ({
            key: `${folder.key}/${file}`,
            label: file,
            icon: 'file-pdf',
            leaf: true,
          }))
        : undefined,
    }));
  });
  protected readonly boardNodes = computed<TxTreeNode[]>(() => {
    const stages = this.stageLabels();
    const board = this.board();
    return GALLERY_BOARD_STAGES.map((stage) => ({
      key: stage,
      label: stages?.[stage] ?? '',
      icon: 'flag',
      draggable: false,
      children: (board[stage] ?? []).map((company) => ({
        key: company,
        label: company,
        icon: 'building',
        droppable: false,
      })),
    }));
  });
  protected readonly movedStage = computed(() => {
    const deal = this.movedDeal();
    const board = this.board();
    return deal
      ? (GALLERY_BOARD_STAGES.find((stage) => board[stage]?.includes(deal)) ?? null)
      : null;
  });

  loadFolder(event: TxTreeNodeEvent): void {
    const key = event.node.key;
    if (this.loadedFolders().includes(key) || this.loadingFolders().includes(key)) {
      return;
    }
    this.loadingFolders.update((keys) => [...keys, key]);
    timer(GALLERY_LAZY_DELAY_MS)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.loadedFolders.update((keys) => [...keys, key]);
        this.loadingFolders.update((keys) => keys.filter((other) => other !== key));
      });
  }

  resetFolders(): void {
    this.loadedFolders.set([]);
    this.loadingFolders.set([]);
  }

  dropDeal(event: TxTreeNodeDropEvent): void {
    const target = event.dropNode;
    if (!target) {
      return;
    }
    const isStage = GALLERY_BOARD_STAGES.includes(target.key);
    if (isStage === (event.position === 'inside')) {
      this.movedDeal.set(event.dragNode.key);
      event.accept();
    }
  }

  saveBoard(nodes: TxTreeNode[]): void {
    this.board.set(
      Object.fromEntries(
        nodes.map((node) => [node.key, (node.children ?? []).map((child) => child.key)]),
      ),
    );
  }

  private selectionLabels(selection: TxTreeSelection): string {
    const nodes = Array.isArray(selection) ? selection : selection ? [selection] : [];
    return nodes.map((node) => node.label).join(', ');
  }
}
