import { TxSelectButton } from '@tectra-ng/ui/select-button';
import { ChangeDetectionStrategy, Component, computed, inject, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxPinnedTabOption, TxPinnedTabs } from '@tectra-ng/blocks/pinned-tabs';
import {
  TxFilterField,
  TxFiltersPanel,
  TxFiltersReset,
  TxHasFilterValuePipe,
} from '@tectra-ng/blocks/filters-panel';
import { TxButton } from '@tectra-ng/ui/button';
import { TxInput } from '@tectra-ng/ui/input';
import { TxLabel } from '@tectra-ng/ui/label';
import { TxSelect } from '@tectra-ng/ui/select';
import { TxTabItem } from '@tectra-ng/ui/tabs';
import { TxTooltip } from '@tectra-ng/ui/tooltip';
import { TxDebounceInput } from '@tectra-ng/utils/debounce-input';
import {
  TASK_DEFAULT_PINNED,
  TASK_VIEWS,
  TASKS_MODE_ICONS,
  TASKS_MODES,
  TASKS_PINNED_STATE_KEY,
} from '../../data/tasks.data';
import { TASKS_SCOPE } from '../../data/tasks-scope.data';
import { TasksService } from '../../services/tasks.service';

@Component({
  selector: 'moss-tasks-toolbar',
  imports: [
    TxSelectButton,
    FormsModule,
    TranslocoDirective,
    TxFilterField,
    TxFiltersPanel,
    TxFiltersReset,
    TxHasFilterValuePipe,
    TxPinnedTabs,
    TxButton,
    TxInput,
    TxLabel,
    TxSelect,
    TxTooltip,
    TxDebounceInput,
  ],
  templateUrl: './tasks-toolbar.component.html',
  styleUrl: './tasks-toolbar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TasksToolbarComponent {
  private tasksService = inject(TasksService);
  private viewLabels = translateObjectSignal('views', {}, TASKS_SCOPE);
  private modeLabels = translateObjectSignal('modes', {}, TASKS_SCOPE);
  private readonly pinnedTabs = viewChild.required(TxPinnedTabs);

  protected readonly pinnedStateKey = TASKS_PINNED_STATE_KEY;
  protected readonly defaultPinned = TASK_DEFAULT_PINNED;
  protected readonly view = computed(() => this.tasksService.filters.value().view);
  protected readonly search = computed(() => this.tasksService.filters.value().search);
  protected readonly mode = this.tasksService.mode;
  protected readonly isLoading = this.tasksService.tasks.isLoading;
  protected readonly selectedViews = computed<string[]>(() => {
    const view = this.view();
    return view ? [view] : [];
  });
  protected readonly canPin = computed(() => {
    const view = this.view();
    return !!view && !this.pinnedTabs().pinned().includes(view);
  });
  protected readonly viewOptions = computed<TxPinnedTabOption[]>(() => {
    const labels = this.viewLabels();
    return TASK_VIEWS.map((view) => ({ value: view, label: labels?.[view] ?? '' }));
  });
  protected readonly modeTabs = computed<TxTabItem[]>(() => {
    const labels = this.modeLabels();
    return TASKS_MODES.map((mode) => ({
      value: mode,
      label: labels?.[mode] ?? '',
      icon: TASKS_MODE_ICONS[mode],
    }));
  });

  changeViews(values: readonly string[]): void {
    this.changeView(values[0] ?? null);
  }

  changeView(value: unknown): void {
    this.tasksService.changeView(TASK_VIEWS.find((view) => view === value) ?? null);
  }

  pinView(): void {
    const view = this.view();
    if (view) {
      this.pinnedTabs().pin(view);
    }
  }

  resetFilters(): void {
    this.tasksService.updateFilters({ view: null, search: '' });
  }

  changeSearch(search: string): void {
    this.tasksService.changeSearch(search);
  }

  changeMode(value: unknown): void {
    const mode = TASKS_MODES.find((item) => item === value);
    if (mode) {
      this.tasksService.changeMode(mode);
    }
  }
}
