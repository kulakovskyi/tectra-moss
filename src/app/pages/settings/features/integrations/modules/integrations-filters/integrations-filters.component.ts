import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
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
import { TxTooltip } from '@tectra-ng/ui/tooltip';
import { TxDebounceInput } from '@tectra-ng/utils/debounce-input';
import { IntegrationCategory } from '@moss-api/settings';
import { SETTINGS_INTEGRATIONS_SCOPE } from '../../data/settings-integrations-scope.data';
import { SettingsIntegrationsService } from '../../services/settings-integrations.service';
import { IntegrationConnection } from '../../types/integration-connection.enum';
import { IntegrationsOption } from '../../types/integrations-option.interface';

@Component({
  selector: 'moss-integrations-filters',
  imports: [
    FormsModule,
    TranslocoDirective,
    TxFiltersPanel,
    TxFilterField,
    TxFiltersReset,
    TxHasFilterValuePipe,
    TxButton,
    TxInput,
    TxLabel,
    TxSelect,
    TxTooltip,
    TxDebounceInput,
  ],
  templateUrl: './integrations-filters.component.html',
  styleUrl: './integrations-filters.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IntegrationsFiltersComponent {
  private settingsIntegrationsService = inject(SettingsIntegrationsService);

  private categoryTexts = translateObjectSignal('categories', {}, SETTINGS_INTEGRATIONS_SCOPE);
  private connectionTexts = translateObjectSignal('connections', {}, SETTINGS_INTEGRATIONS_SCOPE);

  protected readonly filters = this.settingsIntegrationsService.filters;
  protected readonly categoryOptions = computed<IntegrationsOption<IntegrationCategory>[]>(() => {
    const texts = this.categoryTexts();
    return Object.values(IntegrationCategory).map((category) => ({
      value: category,
      label: texts?.[category] ?? category,
    }));
  });
  protected readonly connectionOptions = computed<IntegrationsOption<IntegrationConnection>[]>(
    () => {
      const texts = this.connectionTexts();
      return Object.values(IntegrationConnection).map((connection) => ({
        value: connection,
        label: texts?.[connection] ?? connection,
      }));
    },
  );

  changeSearch(search: string): void {
    this.settingsIntegrationsService.updateFilters({ search });
  }

  changeCategory(category: IntegrationCategory | null): void {
    this.settingsIntegrationsService.updateFilters({ category });
  }

  changeConnection(connection: IntegrationConnection | null): void {
    this.settingsIntegrationsService.updateFilters({ connection });
  }

  resetFilters(): void {
    this.settingsIntegrationsService.resetFilters();
  }
}
