import { ReportResult } from '@moss-api/report-builder';

export function reportSegmentNames(
  result: ReportResult,
  labels: Partial<Record<string, Partial<Record<string, string>>>> | undefined,
): string[] {
  return result.segments.map(
    (segment) => segment.name ?? labels?.[result.breakdown]?.[segment.key] ?? segment.key,
  );
}
