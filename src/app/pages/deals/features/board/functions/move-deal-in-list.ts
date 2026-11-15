import { TxKanbanItemDrop } from '@tectra-ng/blocks/kanban';
import { Deal, DealStage } from '@moss-api/deals';

export function moveDealInList(deals: Deal[], drop: TxKanbanItemDrop, stage: DealStage): Deal[] {
  const moved = deals.find((deal) => deal.id === drop.itemId);
  if (!moved) {
    return deals;
  }
  const rest = deals.filter((deal) => deal.id !== drop.itemId);
  const anchor = drop.afterId
    ? rest.findIndex((deal) => deal.id === drop.afterId)
    : drop.beforeId
      ? rest.findIndex((deal) => deal.id === drop.beforeId) + 1
      : -1;
  const index = anchor < 0 ? rest.length : anchor;
  return [...rest.slice(0, index), { ...moved, stage }, ...rest.slice(index)];
}
