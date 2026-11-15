import { FinanceCashStep } from '../dto/finance-cash-step.enum';
import { FinanceRegionKey } from '../dto/finance-region-key.enum';
import { FinanceReportPeriod } from '../dto/finance-report-period.enum';
import {
  FinanceCashFlowStep,
  FinanceRegion,
  FinanceReport,
  FinanceSpendLine,
  FinanceWeek,
} from '../dto/finance-report.dto';
import { FinanceSpendGroup } from '../dto/finance-spend-group.enum';
import { FinanceSpendItem } from '../dto/finance-spend-item.enum';
import { FinanceTeamKey } from '../dto/finance-team-key.enum';

const PERIODS: Record<FinanceReportPeriod, { weeks: number; scale: number; opening: number }> = {
  [FinanceReportPeriod.Quarter]: { weeks: 13, scale: 1, opening: 512000 },
  [FinanceReportPeriod.HalfYear]: { weeks: 26, scale: 2.05, opening: 468000 },
  [FinanceReportPeriod.Year]: { weeks: 52, scale: 4.1, opening: 389000 },
};

const CASH_FLOW: [FinanceCashStep, number][] = [
  [FinanceCashStep.NewDeals, 358000],
  [FinanceCashStep.Renewals, 184000],
  [FinanceCashStep.Refunds, -19000],
  [FinanceCashStep.Payroll, -287000],
  [FinanceCashStep.Marketing, -86000],
  [FinanceCashStep.Operations, -66000],
];

const SPEND: [FinanceSpendGroup, FinanceSpendItem, number][] = [
  [FinanceSpendGroup.People, FinanceSpendItem.Sales, 142000],
  [FinanceSpendGroup.People, FinanceSpendItem.Support, 78000],
  [FinanceSpendGroup.People, FinanceSpendItem.Success, 67000],
  [FinanceSpendGroup.Marketing, FinanceSpendItem.Ads, 41000],
  [FinanceSpendGroup.Marketing, FinanceSpendItem.Events, 27000],
  [FinanceSpendGroup.Marketing, FinanceSpendItem.Content, 18000],
  [FinanceSpendGroup.Software, FinanceSpendItem.Crm, 16000],
  [FinanceSpendGroup.Software, FinanceSpendItem.Email, 9000],
  [FinanceSpendGroup.Software, FinanceSpendItem.Analytics, 12000],
  [FinanceSpendGroup.Travel, FinanceSpendItem.Flights, 14000],
  [FinanceSpendGroup.Travel, FinanceSpendItem.Hotels, 8000],
  [FinanceSpendGroup.Office, FinanceSpendItem.Rent, 21000],
  [FinanceSpendGroup.Office, FinanceSpendItem.Equipment, 8000],
];

const SELLERS: [FinanceRegionKey, FinanceTeamKey, string, number, number, number][] = [
  [FinanceRegionKey.NorthAmerica, FinanceTeamKey.Enterprise, 'Daniel Reyes', 184200, 170000, 9],
  [FinanceRegionKey.NorthAmerica, FinanceTeamKey.Enterprise, 'Olivia Hart', 161900, 165000, 8],
  [FinanceRegionKey.NorthAmerica, FinanceTeamKey.MidMarket, 'Ben Carter', 96400, 90000, 14],
  [FinanceRegionKey.NorthAmerica, FinanceTeamKey.MidMarket, 'Emma Clarke', 81300, 90000, 12],
  [FinanceRegionKey.Europe, FinanceTeamKey.Enterprise, 'Priya Nair', 142300, 150000, 7],
  [FinanceRegionKey.Europe, FinanceTeamKey.Enterprise, 'Lucas Moreau', 128700, 120000, 6],
  [FinanceRegionKey.Europe, FinanceTeamKey.MidMarket, 'Sofia Rossi', 88900, 80000, 13],
  [FinanceRegionKey.Europe, FinanceTeamKey.MidMarket, 'Noah Fischer', 64200, 80000, 10],
  [FinanceRegionKey.AsiaPacific, FinanceTeamKey.Enterprise, 'Aiko Tanaka', 118500, 110000, 6],
  [FinanceRegionKey.AsiaPacific, FinanceTeamKey.Enterprise, 'Rahul Mehta', 102800, 110000, 5],
  [FinanceRegionKey.AsiaPacific, FinanceTeamKey.MidMarket, 'Tom Becker', 97800, 95000, 15],
  [FinanceRegionKey.AsiaPacific, FinanceTeamKey.MidMarket, 'Mia Svensson', 71600, 85000, 11],
];

function weekStart(offset: number): string {
  return new Date(Date.UTC(2025, 10, 17 + offset * 7)).toISOString();
}

function createYearWeeks(): FinanceWeek[] {
  const weeks: FinanceWeek[] = [];
  let close = 1180000;
  for (let index = 0; index < 52; index++) {
    const wave = Math.sin(index * 0.55) * 52000 + Math.cos(index * 0.21) * 31000;
    const open = close;
    close = Math.round((open + wave + 6500) / 100) * 100;
    const spread = 18000 + Math.abs(Math.sin(index * 1.7)) * 34000;
    weeks.push({
      week: weekStart(index),
      open,
      close,
      high: Math.round((Math.max(open, close) + spread) / 100) * 100,
      low: Math.round((Math.min(open, close) - spread * 0.8) / 100) * 100,
      deals: Math.round(9 + Math.abs(wave) / 4000 + ((index * 7) % 6)),
    });
  }
  return weeks;
}

function createCashFlow(scale: number, opening: number): FinanceCashFlowStep[] {
  return [
    { step: FinanceCashStep.OpeningCash, value: opening, total: false },
    ...CASH_FLOW.map(([step, value]) => ({
      step,
      value: Math.round((value * scale) / 1000) * 1000,
      total: false,
    })),
    { step: FinanceCashStep.ClosingCash, value: null, total: true },
  ];
}

function createSpend(scale: number): FinanceSpendLine[] {
  return SPEND.map(([group, item, amount]) => ({
    group,
    item,
    amount: Math.round((amount * scale) / 100) * 100,
  }));
}

function createRegions(scale: number): FinanceRegion[] {
  return Object.values(FinanceRegionKey).map((region) => ({
    id: `region-${region}`,
    region,
    teams: Object.values(FinanceTeamKey).map((team) => ({
      id: `team-${region}-${team}`,
      team,
      sellers: SELLERS.filter((seller) => seller[0] === region && seller[1] === team).map(
        ([, , name, revenue, target, deals], index) => ({
          id: `seller-${region}-${team}-${index}`,
          name,
          revenue: Math.round((revenue * scale) / 100) * 100,
          target: Math.round((target * scale) / 1000) * 1000,
          deals: Math.round(deals * scale),
        }),
      ),
    })),
  }));
}

function createReport(period: FinanceReportPeriod, weeks: FinanceWeek[]): FinanceReport {
  const { weeks: count, scale, opening } = PERIODS[period];
  return {
    period,
    currency: 'USD',
    weeks: weeks.slice(-count),
    cashFlow: createCashFlow(scale, opening),
    spend: createSpend(scale),
    regions: createRegions(scale),
  };
}

export function createFinanceReportFixtures(): Record<FinanceReportPeriod, FinanceReport> {
  const weeks = createYearWeeks();
  return {
    [FinanceReportPeriod.Quarter]: createReport(FinanceReportPeriod.Quarter, weeks),
    [FinanceReportPeriod.HalfYear]: createReport(FinanceReportPeriod.HalfYear, weeks),
    [FinanceReportPeriod.Year]: createReport(FinanceReportPeriod.Year, weeks),
  };
}
