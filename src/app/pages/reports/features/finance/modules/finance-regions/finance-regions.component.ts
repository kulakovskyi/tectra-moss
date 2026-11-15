import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import { TxExport, TxExportField, TxExportOptions } from '@tectra-ng/ui/export';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxTableCell, TxTableColumn } from '@tectra-ng/ui/table';
import { TxTreeTable, TxTreeTableNode, flattenTreeTable } from '@tectra-ng/ui/tree-table';
import { TxNumberPipe } from '@tectra-ng/utils/number';
import { FinanceRegion, FinanceReportPeriod } from '@moss-api/finance-report';
import {
  FINANCE_ATTAINMENT_FORMAT,
  FINANCE_EXPANDED_KEYS,
  FINANCE_EXPORT_FORMATS,
  FINANCE_REGION_COLUMNS,
} from '../../data/finance-report.data';
import { FINANCE_REPORT_SCOPE } from '../../data/finance-report-scope.data';
import { attainmentTone } from '../../functions/attainment-tone';
import { FinanceRegionRow } from '../../types/finance-region-row.interface';
import { FinanceRegionTotal } from '../../types/finance-region-total.interface';
import { FinanceRowLevel } from '../../types/finance-row-level.enum';

@Component({
  selector: 'moss-finance-regions',
  imports: [
    TranslocoDirective,
    TxAmount,
    TxButton,
    TxCard,
    TxExport,
    TxPill,
    TxTableCell,
    TxTreeTable,
    TxNumberPipe,
  ],
  templateUrl: './finance-regions.component.html',
  styleUrl: './finance-regions.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FinanceRegionsComponent {
  private texts = translateObjectSignal('regions', {}, FINANCE_REPORT_SCOPE);
  private periodLabels = translateObjectSignal('periods', {}, FINANCE_REPORT_SCOPE);

  readonly regions = input.required<FinanceRegion[]>();
  readonly currency = input.required<string>();
  readonly period = input.required<FinanceReportPeriod>();
  readonly loading = input(false);

  protected readonly FinanceRowLevel = FinanceRowLevel;
  protected readonly attainmentFormat = FINANCE_ATTAINMENT_FORMAT;
  protected readonly exportFormats = FINANCE_EXPORT_FORMATS;
  protected readonly initialExpanded = FINANCE_EXPANDED_KEYS;
  protected readonly columns = computed<TxTableColumn[]>(() =>
    FINANCE_REGION_COLUMNS.map((column) => ({
      ...column,
      header: this.texts()['columns']?.[column.field] ?? '',
    })),
  );
  protected readonly nodes = computed<TxTreeTableNode<FinanceRegionRow>[]>(() => {
    const texts = this.texts();
    return this.regions().map((region) => {
      const teams = region.teams.map((team) => {
        const sellers = team.sellers.map((seller) => ({
          key: seller.id,
          data: this.toRow(seller.id, FinanceRowLevel.Seller, seller.name, seller),
        }));
        return {
          key: team.id,
          data: this.toRow(
            team.id,
            FinanceRowLevel.Team,
            texts['teams']?.[team.team] ?? '',
            this.sum(sellers.map((node) => node.data)),
          ),
          children: sellers,
        };
      });
      return {
        key: region.id,
        data: this.toRow(
          region.id,
          FinanceRowLevel.Region,
          texts['names']?.[region.region] ?? '',
          this.sum(teams.map((node) => node.data)),
        ),
        children: teams,
      };
    });
  });
  protected readonly exportRows = computed(() =>
    flattenTreeTable(this.nodes()).map((node) => node.data),
  );
  protected readonly exportFields = computed<TxExportField<FinanceRegionRow>[]>(() => {
    const columns = this.texts()['columns'] ?? {};
    return [
      { field: 'levelLabel', title: columns['level'] ?? '', width: 10 },
      { field: 'name', title: columns['name'] ?? '', width: 24 },
      { field: 'revenue', title: columns['revenue'] ?? '', type: 'number', format: '#,##0' },
      { field: 'target', title: columns['target'] ?? '', type: 'number', format: '#,##0' },
      { field: 'attainment', title: columns['attainment'] ?? '', type: 'number', format: '0%' },
      { field: 'deals', title: columns['deals'] ?? '', type: 'number' },
    ];
  });
  protected readonly exportOptions = computed<TxExportOptions>(() => ({
    subtitle: this.periodLabels()[this.period()] ?? '',
    showDate: true,
  }));
  protected readonly exportFilename = computed(() => `finance-revenue-${this.period()}`);

  private toRow(
    id: string,
    level: FinanceRowLevel,
    name: string,
    total: FinanceRegionTotal,
  ): FinanceRegionRow {
    const attainment = total.target ? total.revenue / total.target : 0;
    return {
      id,
      level,
      levelLabel: this.texts()['levels']?.[level] ?? '',
      name,
      revenue: total.revenue,
      target: total.target,
      attainment,
      tone: attainmentTone(attainment),
      deals: total.deals,
    };
  }

  private sum(rows: FinanceRegionTotal[]): FinanceRegionTotal {
    return rows.reduce(
      (total, row) => ({
        revenue: total.revenue + row.revenue,
        target: total.target + row.target,
        deals: total.deals + row.deals,
      }),
      { revenue: 0, target: 0, deals: 0 },
    );
  }
}
