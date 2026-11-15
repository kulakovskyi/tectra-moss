import { TxIconName } from '@tectra-ng/icons';
import { TxPillTone } from '@tectra-ng/ui/pill';
import { DealStage } from '@moss-api/deals';

export const DEAL_STAGES: readonly DealStage[] = [
  DealStage.Lead,
  DealStage.Qualified,
  DealStage.Proposal,
  DealStage.Negotiation,
  DealStage.Won,
  DealStage.Lost,
];

export const DEAL_PIPELINE_STAGES: readonly DealStage[] = [
  DealStage.Lead,
  DealStage.Qualified,
  DealStage.Proposal,
  DealStage.Negotiation,
  DealStage.Won,
];

export const DEAL_CLOSED_STAGES: readonly DealStage[] = [DealStage.Won, DealStage.Lost];

export const DEAL_STAGE_TONES: Record<DealStage, TxPillTone> = {
  [DealStage.Lead]: 'neutral',
  [DealStage.Qualified]: 'help',
  [DealStage.Proposal]: 'info',
  [DealStage.Negotiation]: 'warn',
  [DealStage.Won]: 'success',
  [DealStage.Lost]: 'danger',
};

export const DEAL_STAGE_ICONS: Record<DealStage, TxIconName> = {
  [DealStage.Lead]: 'user-plus',
  [DealStage.Qualified]: 'check-circle',
  [DealStage.Proposal]: 'file-edit',
  [DealStage.Negotiation]: 'comments',
  [DealStage.Won]: 'trophy',
  [DealStage.Lost]: 'times-circle',
};

export const DEAL_MONEY_FORMAT: Intl.NumberFormatOptions = {
  style: 'currency',
  currency: 'USD',
  currencyDisplay: 'narrowSymbol',
  notation: 'compact',
  maximumFractionDigits: 1,
};
