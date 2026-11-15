import { ProductGroup, ProductStatus } from '@moss-api/products';
import { QuoteItem } from '../types/quote-item.interface';

export function toQuoteItems(groups: readonly ProductGroup[]): QuoteItem[] {
  return groups.flatMap((group) =>
    group.products
      .filter((product) => product.status !== ProductStatus.Retired)
      .flatMap((product) =>
        product.plans.length
          ? product.plans.map((plan) => ({
              id: plan.id,
              productId: product.id,
              category: product.category,
              label: `${product.name}, ${plan.name}`,
              price: plan.price,
            }))
          : [
              {
                id: product.id,
                productId: product.id,
                category: product.category,
                label: product.name,
                price: product.price,
              },
            ],
      ),
  );
}
