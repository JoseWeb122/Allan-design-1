'use client';

export default function AnnouncementBar() {
  return (
    <div className="bg-jet border-b border-gold/10 py-2 overflow-hidden">
      <div className="flex items-center justify-center gap-8">
        <div className="flex items-center gap-8 whitespace-nowrap animate-marquee">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center gap-8">
              <span className="text-[10px] md:text-xs tracking-[0.25em] uppercase text-white/80 font-medium">
                THE STREETWEAR EDIT — DISCOVER THE SOLID RACKS COLLECTION
              </span>
              <span className="text-gold text-xs">✦</span>
              <span className="text-[10px] md:text-xs tracking-[0.25em] uppercase text-gold/80 font-medium">
                FREE SHIPPING ON ORDERS OVER $150
              </span>
              <span className="text-gold text-xs">✦</span>
              <span className="text-[10px] md:text-xs tracking-[0.25em] uppercase text-white/80 font-medium">
                NEW ARRIVALS — THE LATEST DROP
              </span>
              <span className="text-gold text-xs">✦</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
