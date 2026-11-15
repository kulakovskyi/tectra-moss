import { DealStage } from '@moss-api/deals';

export function isDealStage(value: string): value is DealStage {
  return (Object.values(DealStage) as string[]).includes(value);
}
