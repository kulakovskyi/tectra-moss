import { TxAccordionValue } from '@tectra-ng/ui/accordion';

export function toArticleId(value: TxAccordionValue): string {
  const first = Array.isArray(value) ? value[0] : value;
  return first === null || first === undefined ? '' : String(first);
}
