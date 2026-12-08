'use client';

import CollectionPage from '@/components/CollectionPage';
import { getNewArrivals } from '@/data/products';

export default function NewArrivalsPage() {
  const products = getNewArrivals();
  return (
    <CollectionPage
      title="NEW ARRIVALS"
      subtitle="Just Dropped"
      description="Fresh pieces. New energy. The latest additions to the Solid Racks collection — shop new season essentials before anyone else."
      bannerImage="/images/new-arrivals.jpg"
      products={products}
    />
  );
}
