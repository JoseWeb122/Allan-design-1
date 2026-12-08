'use client';

import CollectionPage from '@/components/CollectionPage';
import { getProductsByCategory } from '@/data/products';

export default function WomenPage() {
  const products = getProductsByCategory('women');
  return (
    <CollectionPage
      title="WOMEN"
      subtitle="Women's Collection"
      description="Modern silhouettes and effortless expression. Tailored essentials, premium streetwear, and contemporary pieces built for the everyday."
      bannerImage="/images/women-collection.jpg"
      products={products}
    />
  );
}
