import { TxTabValue } from '@tectra-ng/ui/tabs';

export function pickOption<T extends TxTabValue>(
  options: readonly T[],
  value: unknown,
): T | undefined {
  return options.find((option) => option === value);
}
