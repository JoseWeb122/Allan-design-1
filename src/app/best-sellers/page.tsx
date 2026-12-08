'use client';

import CollectionPage from '@/components/CollectionPage';
import { getBestSellers } from '@/data/products';

export default function BestSellersPage() {
  const products = getBestSellers();
  return (
    <CollectionPage
      title="BEST SELLERS"
      subtitle="The Solid Selection"
      description="Our most-loved pieces. Customer favorites and wardrobe staples — the Solid Racks essentials that define the brand."
      bannerImage="/images/campaign.jpg"
      products={products}
    />
  );
}
