import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TranslocoDirective, TranslocoService, translateObjectSignal } from '@jsverse/transloco';
import {
  TxHeatmap,
  TxHeatmapColumnGroup,
  TxHeatmapLegendItem,
  TxHeatmapRow,
} from '@tectra-ng/charts/heatmap';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { TxCard } from '@tectra-ng/ui/card';
import { MS_IN_DAY, MS_IN_HOUR } from '@tectra-ng/utils/date';
import { TeamActivityCell } from '@moss-api/team-report';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import {
  TEAM_ACTIVITY_BANDS,
  TEAM_ACTIVITY_DT,
  TEAM_ACTIVITY_FIRST_MONDAY,
  TEAM_ACTIVITY_LEVELS,
  TEAM_ACTIVITY_WEEKDAYS,
} from '../../data/team-report.data';
import { TEAM_REPORT_SCOPE } from '../../data/team-report-scope.data';

@Component({
  selector: 'moss-team-activity',
  imports: [TranslocoDirective, TxHeatmap, TxCard],
  templateUrl: './team-activity.component.html',
  styleUrl: './team-activity.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeamActivityComponent {
  private txLocaleService = inject(TxLocaleService);
  private translocoService = inject(TranslocoService);

  private texts = translateObjectSignal('activity', {}, TEAM_REPORT_SCOPE);

  readonly activity = input.required<TeamActivityCell[]>();

  protected readonly levels = TEAM_ACTIVITY_LEVELS;
  protected readonly dt = TEAM_ACTIVITY_DT;
  protected readonly groups = computed<TxHeatmapColumnGroup[]>(() =>
    TEAM_ACTIVITY_BANDS.map((band) => ({
      key: band.key,
      label: this.texts()['bands']?.[band.key] ?? '',
      columns: band.hours.map((hour) => ({ key: String(hour), label: String(hour) })),
    })),
  );
  protected readonly step = computed(() => {
    const max = Math.max(0, ...this.activity().map((cell) => cell.count));
    return Math.max(10, Math.ceil(max / TEAM_ACTIVITY_LEVELS / 10) * 10);
  });
  protected readonly scaleMax = computed(() => this.step() * TEAM_ACTIVITY_LEVELS);
  protected readonly legend = computed<TxHeatmapLegendItem[]>(() => {
    const format = new Intl.NumberFormat(this.txLocaleService.locale().intl);
    const step = this.step();
    return Array.from({ length: TEAM_ACTIVITY_LEVELS }, (_, index) => ({
      value: step * (index + 1),
      label:
        index === TEAM_ACTIVITY_LEVELS - 1
          ? `${format.format(step * index + 1)}+`
          : `${format.format(step * index + 1)}–${format.format(step * (index + 1))}`,
    }));
  });
  protected readonly rows = computed<TxHeatmapRow[]>(() => {
    const intl = this.txLocaleService.locale().intl;
    const ready = Boolean(this.texts()['tooltip']);
    const weekday = new Intl.DateTimeFormat(intl, { weekday: 'short', timeZone: 'UTC' });
    const longWeekday = new Intl.DateTimeFormat(intl, { weekday: 'long', timeZone: 'UTC' });
    const time = new Intl.DateTimeFormat(intl, {
      hour: 'numeric',
      minute: '2-digit',
      timeZone: 'UTC',
    });
    const number = new Intl.NumberFormat(intl);
    const hours = TEAM_ACTIVITY_BANDS.flatMap((band) => band.hours);
    return TEAM_ACTIVITY_WEEKDAYS.map((day) => {
      const date = TEAM_ACTIVITY_FIRST_MONDAY + (day - 1) * MS_IN_DAY;
      return {
        key: String(day),
        label: weekday.format(date),
        cells: hours.map((hour) => {
          const count =
            this.activity().find((cell) => cell.weekday === day && cell.hour === hour)?.count ??
            null;
          return {
            value: count,
            tooltip:
              ready && count !== null
                ? this.translocoService.translate(
                    `${MossTranslationScope.TeamReport}.activity.tooltip`,
                    {
                      day: longWeekday.format(date),
                      hour: time.format(date + hour * MS_IN_HOUR),
                      count: number.format(count),
                    },
                  )
                : undefined,
          };
        }),
      };
    });
  });
}
