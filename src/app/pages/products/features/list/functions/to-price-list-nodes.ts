import { TxTreeTableNode } from '@tectra-ng/ui/tree-table';
import { Product, ProductGroup } from '@moss-api/products';
import { PriceListRow } from '../types/price-list-row.interface';
import { PriceListRowKind } from '../types/price-list-row-kind.enum';

export function toPriceListNodes(groups: readonly ProductGroup[]): TxTreeTableNode<PriceListRow>[] {
  return groups.map((group) => ({
    key: group.category,
    data: {
      id: group.category,
      kind: PriceListRowKind.Category,
      category: group.category,
      productId: '',
      name: group.category,
      sku: '',
      price: null,
      currency: '',
      billing: null,
      status: null,
      tags: [],
      count: group.products.length,
      updatedAt: null,
    },
    children: group.products.map(toProductNode),
  }));
}

function toProductNode(product: Product): TxTreeTableNode<PriceListRow> {
  const row: PriceListRow = {
    id: product.id,
    kind: PriceListRowKind.Product,
    category: product.category,
    productId: product.id,
    name: product.name,
    sku: product.sku,
    price: product.price,
    currency: product.currency,
    billing: product.billing,
    status: product.status,
    tags: product.tags.map((value) => ({ value })),
    count: product.plans.length,
    updatedAt: product.updatedAt,
  };
  return {
    key: product.id,
    data: row,
    children: product.plans.length
      ? product.plans.map((plan) => ({
          key: plan.id,
          data: {
            ...row,
            id: plan.id,
            kind: PriceListRowKind.Plan,
            name: plan.name,
            sku: plan.sku,
            price: plan.price,
            billing: plan.billing,
            status: null,
            tags: [],
            count: 0,
          },
        }))
      : undefined,
  };
}
