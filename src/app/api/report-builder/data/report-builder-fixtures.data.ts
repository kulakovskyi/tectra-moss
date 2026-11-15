import { MS_IN_DAY, MS_IN_WEEK } from '@tectra-ng/utils/date';
import { CONTACT_OWNERS } from '@moss-api/contacts';
import { ReportBreakdown } from '../dto/report-breakdown.enum';
import { ReportGranularity } from '../dto/report-granularity.enum';
import { ReportMetric } from '../dto/report-metric.enum';
import { ReportQuery, ReportResult, ReportSegment } from '../dto/report.dto';

const WEEKLY_UP_TO_DAYS = 62;

const MAX_PERIODS = 36;

const WEEKS_IN_MONTH = 4.3;

const METRIC_BASE: Record<ReportMetric, number> = {
  [ReportMetric.Revenue]: 18400,
  [ReportMetric.NewDeals]: 16,
  [ReportMetric.Meetings]: 48,
  [ReportMetric.Calls]: 186,
  [ReportMetric.NewContacts]: 57,
};

const SEGMENT_KEYS: Record<Exclude<ReportBreakdown, ReportBreakdown.Seller>, string[]> = {
  [ReportBreakdown.Team]: ['inbound', 'outbound', 'partners', 'enterprise'],
  [ReportBreakdown.Industry]: ['software', 'retail', 'healthcare', 'finance', 'manufacturing'],
  [ReportBreakdown.CompanySize]: ['small', 'midMarket', 'enterprise'],
  [ReportBreakdown.Source]: ['website', 'referral', 'events', 'outbound', 'partners'],
  [ReportBreakdown.Plan]: ['starter', 'growth', 'scale'],
};

function seededRandom(text: string): () => number {
  let state = [...text].reduce(
    (hash, char) => Math.imul(hash ^ char.charCodeAt(0), 16777619),
    2166136261,
  );
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function scopeShare(scope: string | null): number {
  if (!scope) {
    return 1;
  }
  return scope.length > 2
    ? 0.3 + seededRandom(scope)() * 0.15
    : 0.12 + seededRandom(scope)() * 0.12;
}

function reportPeriods(
  from: number,
  to: number,
): { granularity: ReportGranularity; periods: number[] } {
  if ((to - from) / MS_IN_DAY <= WEEKLY_UP_TO_DAYS) {
    const periods: number[] = [];
    for (let time = from; time <= to && periods.length < MAX_PERIODS; time += MS_IN_WEEK) {
      periods.push(time);
    }
    return { granularity: ReportGranularity.Week, periods };
  }
  const start = new Date(from);
  const end = new Date(to);
  const periods: number[] = [];
  for (
    let month = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), 1));
    month <= end && periods.length < MAX_PERIODS;
    month = new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth() + 1, 1))
  ) {
    periods.push(month.getTime());
  }
  return { granularity: ReportGranularity.Month, periods };
}

function segmentList(breakdown: ReportBreakdown): Omit<ReportSegment, 'values'>[] {
  return breakdown === ReportBreakdown.Seller
    ? CONTACT_OWNERS.map((owner) => ({ key: owner.id, name: owner.name }))
    : SEGMENT_KEYS[breakdown].map((key) => ({ key, name: null }));
}

export function createReportResult(query: ReportQuery): ReportResult {
  const from = Date.parse(query.from);
  const to = Math.max(from, Date.parse(query.to));
  const { granularity, periods } = reportPeriods(from, to);
  const base =
    (METRIC_BASE[query.metric] * scopeShare(query.scope)) /
    (granularity === ReportGranularity.Week ? WEEKS_IN_MONTH : 1);
  const whole = query.metric === ReportMetric.Revenue ? 100 : 1;
  const segments = segmentList(query.breakdown).map((segment) => {
    const random = seededRandom(`${query.metric}|${query.breakdown}|${query.scope}|${segment.key}`);
    const weight = 0.45 + random() * 1.1;
    const trend = -0.015 + random() * 0.05;
    return {
      ...segment,
      values: periods.map((period, index) => {
        const noise = seededRandom(`${segment.key}|${period}|${query.metric}`)();
        const value = base * weight * (1 + trend * index) * (0.7 + noise * 0.6);
        return Math.max(0, Math.round(value / whole) * whole);
      }),
    };
  });
  return {
    metric: query.metric,
    breakdown: query.breakdown,
    currency: 'USD',
    granularity,
    periods: periods.map((period) => new Date(period).toISOString()),
    segments,
  };
}
