import { CONTACTS_FIXTURE_NOW } from '@moss-api/contacts';
import { SalesBridgeStep } from '../dto/sales-bridge-step.enum';
import { SalesGranularity } from '../dto/sales-granularity.enum';
import { SalesRegion } from '../dto/sales-region.enum';
import { SalesReportPeriod } from '../dto/sales-report-period.enum';
import { SalesForecastPoint, SalesRepResult, SalesReport } from '../dto/sales-report.dto';

const WEEK_PLAN = [
  13000, 13200, 13400, 13600, 13800, 14000, 14200, 14400, 14600, 14800, 15000, 15200, 15400,
];
const WEEK_WON = [12800, 15100, 13900, 16400, 14200, 9600];
const WEEK_DEALS = [3, 4, 3, 4, 3, 2];

const MONTH_PLAN = [
  40000, 41000, 42000, 44000, 46000, 48000, 50000, 52000, 54000, 56000, 58000, 60000,
];
const MONTH_WON = [38200, 41500, 39800, 45200, 48900, 47100, 52600, 55400, 53800, 59700, 31400];
const MONTH_DEALS = [9, 10, 9, 11, 12, 11, 13, 14, 13, 15, 8];

const FORECAST_EXPECTED = [59700, 62500, 66000, 61000, 64500, 69000, 71000, 73500, 76000];
const FORECAST_LOW = [59700, 58000, 59500, 53000, 54500, 57000, 57500, 58500, 59500];
const FORECAST_HIGH = [59700, 67000, 72500, 69000, 74500, 81000, 84500, 88500, 92500];

function utcDate(year: number, month: number, day = 1): string {
  return new Date(Date.UTC(year, month, day)).toISOString();
}

function rep(id: string, name: string, won: number, target: number): SalesRepResult {
  return {
    id,
    name,
    won,
    target,
    ranges: [Math.round(target * 0.6), Math.round(target * 0.85)],
  };
}

function forecast(firstMonth: number, actuals: number, horizon: number): SalesForecastPoint[] {
  const months = actuals + horizon;
  return Array.from({ length: months }, (_, index) => {
    const actual = index < actuals ? MONTH_WON[firstMonth + index] : null;
    const step = index - actuals + 1;
    return {
      month: utcDate(2026, firstMonth + index),
      actual,
      expected: step >= 0 ? FORECAST_EXPECTED[step] : null,
      low: step >= 0 ? FORECAST_LOW[step] : null,
      high: step >= 0 ? FORECAST_HIGH[step] : null,
    };
  });
}

export function createSalesReportFixtures(): Record<SalesReportPeriod, SalesReport> {
  const today = new Date(CONTACTS_FIXTURE_NOW).toISOString();
  return {
    [SalesReportPeriod.Quarter]: {
      period: SalesReportPeriod.Quarter,
      currency: 'USD',
      today,
      granularity: SalesGranularity.Week,
      reps: [
        rep('user-2', 'Daniel Reyes', 74200, 96000),
        rep('user-1', 'Olivia Hart', 61900, 90000),
        rep('user-3', 'Priya Nair', 48300, 84000),
        rep('user-4', 'Tom Becker', 41800, 60000),
      ],
      plan: WEEK_PLAN.map((plan, index) => ({
        start: utcDate(2026, 9, 5 + index * 7),
        plan,
        won: WEEK_WON[index] ?? null,
        deals: WEEK_DEALS[index] ?? null,
      })),
      bridge: {
        from: utcDate(2026, 8),
        to: utcDate(2026, 9),
        start: 53800,
        changes: [
          { step: SalesBridgeStep.NewBusiness, value: 7400 },
          { step: SalesBridgeStep.Expansion, value: 2900 },
          { step: SalesBridgeStep.Reactivated, value: 800 },
          { step: SalesBridgeStep.Contraction, value: -1600 },
          { step: SalesBridgeStep.Churn, value: -3600 },
        ],
      },
      forecast: forecast(5, 5, 5),
      winRates: [
        { region: SalesRegion.NorthAmerica, won: 23, closed: 61 },
        { region: SalesRegion.Europe, won: 17, closed: 52 },
        { region: SalesRegion.AsiaPacific, won: 9, closed: 33 },
        { region: SalesRegion.LatinAmerica, won: 5, closed: 23 },
      ],
    },
    [SalesReportPeriod.Year]: {
      period: SalesReportPeriod.Year,
      currency: 'USD',
      today,
      granularity: SalesGranularity.Month,
      reps: [
        rep('user-2', 'Daniel Reyes', 184200, 210000),
        rep('user-1', 'Olivia Hart', 161900, 190000),
        rep('user-3', 'Priya Nair', 142300, 200000),
        rep('user-4', 'Tom Becker', 97800, 150000),
      ],
      plan: MONTH_PLAN.map((plan, index) => ({
        start: utcDate(2026, index),
        plan,
        won: MONTH_WON[index] ?? null,
        deals: MONTH_DEALS[index] ?? null,
      })),
      bridge: {
        from: utcDate(2025, 11),
        to: utcDate(2026, 9),
        start: 36400,
        changes: [
          { step: SalesBridgeStep.NewBusiness, value: 21600 },
          { step: SalesBridgeStep.Expansion, value: 8200 },
          { step: SalesBridgeStep.Reactivated, value: 1900 },
          { step: SalesBridgeStep.Contraction, value: -3100 },
          { step: SalesBridgeStep.Churn, value: -5300 },
        ],
      },
      forecast: forecast(0, 10, 8),
      winRates: [
        { region: SalesRegion.NorthAmerica, won: 88, closed: 244 },
        { region: SalesRegion.Europe, won: 71, closed: 209 },
        { region: SalesRegion.AsiaPacific, won: 38, closed: 131 },
        { region: SalesRegion.LatinAmerica, won: 22, closed: 92 },
      ],
    },
  };
}
