import { DealStage } from '@moss-api/deals';

export interface DealCreateValue {
  name: string;
  companyId: string;
  ownerId: string;
  stage: DealStage;
  amount: number;
  closeDate: Date | null;
}
