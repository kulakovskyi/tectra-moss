import { Product, ProductDraft } from '@moss-api/products';

export function toProductDraft(product: Product): ProductDraft {
  return {
    name: product.name,
    sku: product.sku,
    description: product.description,
    price: product.price,
    billing: product.billing,
    status: product.status,
    tags: [...product.tags],
    plans: product.plans.map((plan) => ({ id: plan.id, name: plan.name, price: plan.price })),
  };
}
