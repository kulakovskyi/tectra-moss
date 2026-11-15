import { FinanceReportPeriod } from '@moss-api/finance-report';

export function isFinanceReportPeriod(value: unknown): value is FinanceReportPeriod {
  return Object.values<unknown>(FinanceReportPeriod).includes(value);
}
