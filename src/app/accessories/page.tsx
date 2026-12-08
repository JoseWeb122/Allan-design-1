'use client';

import CollectionPage from '@/components/CollectionPage';
import { getProductsByCategory } from '@/data/products';

export default function AccessoriesPage() {
  const products = getProductsByCategory('accessories');
  return (
    <CollectionPage
      title="ACCESSORIES"
      subtitle="Accessories"
      description="Finish your look with the right details. Premium caps, beanies, bags, and everyday essentials designed to complement your style."
      bannerImage="/images/accessories-collection.jpg"
      products={products}
    />
  );
}
