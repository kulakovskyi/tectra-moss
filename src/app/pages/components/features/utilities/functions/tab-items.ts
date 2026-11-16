import { TxTabItem, TxTabValue } from '@tectra-ng/ui/tabs';

export function tabItems(
  values: readonly TxTabValue[],
  labels: Record<string, string> | undefined,
): TxTabItem[] {
  return values.map((value) => ({ value, label: labels?.[value] ?? '' }));
}
