import { SalesGranularity } from '@moss-api/sales-report';
import { chartMonthLabels } from '@moss-pages/shared/charts';
import { SALES_WEEK_LABEL_FORMAT } from '../data/sales-report.data';

export function salesBucketLabels(
  starts: readonly string[],
  granularity: SalesGranularity,
  intl: string,
): string[] {
  if (granularity === SalesGranularity.Month) {
    return chartMonthLabels(starts, intl);
  }
  const format = new Intl.DateTimeFormat(intl, SALES_WEEK_LABEL_FORMAT);
  return starts.map((start) => format.format(new Date(start)));
}
