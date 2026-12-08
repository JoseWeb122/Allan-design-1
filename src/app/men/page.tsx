'use client';

import CollectionPage from '@/components/CollectionPage';
import { getProductsByCategory } from '@/data/products';

export default function MenPage() {
  const products = getProductsByCategory('men');
  return (
    <CollectionPage
      title="MEN"
      subtitle="Men's Collection"
      description="Everyday essentials with an urban edge. Premium heavyweight fabrics, bold silhouettes, and pieces designed for movement and self-expression."
      bannerImage="/images/men-collection.jpg"
      products={products}
    />
  );
}
