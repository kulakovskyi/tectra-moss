import { SalesBridgeStep } from './sales-bridge-step.enum';
import { SalesGranularity } from './sales-granularity.enum';
import { SalesRegion } from './sales-region.enum';
import { SalesReportPeriod } from './sales-report-period.enum';

export interface SalesReportQuery {
  period: SalesReportPeriod;
}

export interface SalesRepResult {
  id: string;
  name: string;
  won: number;
  target: number;
  ranges: number[];
}

export interface SalesPlanPoint {
  start: string;
  plan: number;
  won: number | null;
  deals: number | null;
}

export interface SalesBridgeChange {
  step: SalesBridgeStep;
  value: number;
}

export interface SalesBridge {
  from: string;
  to: string;
  start: number;
  changes: SalesBridgeChange[];
}

export interface SalesForecastPoint {
  month: string;
  actual: number | null;
  expected: number | null;
  low: number | null;
  high: number | null;
}

export interface SalesRegionWinRate {
  region: SalesRegion;
  won: number;
  closed: number;
}

export interface SalesReport {
  period: SalesReportPeriod;
  currency: string;
  today: string;
  granularity: SalesGranularity;
  reps: SalesRepResult[];
  plan: SalesPlanPoint[];
  bridge: SalesBridge;
  forecast: SalesForecastPoint[];
  winRates: SalesRegionWinRate[];
}
