'use client';

import { useEffect } from 'react';

const sizeCharts = [
  {
    title: "Men's Tops (Hoodies, Sweatshirts, Tees, Jackets)",
    cols: ['Size', 'Chest (in)', 'Chest (cm)', 'Waist (in)'],
    rows: [
      ['S', '34-36', '86-91', '28-30'],
      ['M', '38-40', '96-102', '31-33'],
      ['L', '42-44', '107-112', '34-36'],
      ['XL', '46-48', '117-122', '37-39'],
      ['XXL', '50-52', '127-132', '40-42'],
    ],
  },
  {
    title: "Women's Tops",
    cols: ['Size', 'Chest (in)', 'Chest (cm)', 'Waist (in)'],
    rows: [
      ['XS', '30-32', '76-81', '23-25'],
      ['S', '33-34', '84-86', '26-27'],
      ['M', '35-37', '89-94', '28-30'],
      ['L', '38-40', '96-102', '31-33'],
      ['XL', '41-43', '104-109', '34-36'],
    ],
  },
  {
    title: 'Bottoms (Unisex)',
    cols: ['Size', 'Waist (in)', 'Hip (in)', 'Inseam (in)'],
    rows: [
      ['S', '28-30', '34-36', '30'],
      ['M', '31-33', '37-39', '31'],
      ['L', '34-36', '40-42', '32'],
      ['XL', '37-39', '43-45', '32'],
    ],
  },
  {
    title: 'Accessories',
    cols: ['Size', 'Cap', 'Beanie', 'Bags'],
    rows: [
      ['One Size', 'Adjustable snapback (fits 54-61cm)', 'Stretch knit (one size fits most)', 'Adjustable straps'],
    ],
  },
];

const fitNotes = [
  'Most Solid Racks pieces are designed with an oversized, relaxed fit.',
  'If you prefer a more tailored fit, we recommend sizing down one size.',
  'For between sizes, size up for comfort or size down for a more fitted look.',
  'Heavyweight fleece may shrink approximately 2-3% after the first wash.',
  'Specific fit notes are included on individual product pages.',
];

export default function SizeGuidePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-5 md:px-8">
        <div className="text-center mb-14">
          <p className="text-[10px] tracking-[0.3em] uppercase text-gold mb-3">Customer Care</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">SIZE GUIDE</h1>
          <p className="text-sm text-white/60 max-w-md mx-auto leading-relaxed">
            Find your perfect fit. All measurements are in inches and measured flat.
          </p>
        </div>

        <div className="space-y-10">
          {sizeCharts.map((chart) => (
            <div key={chart.title} className="bg-rich border border-white/10 overflow-hidden">
              <h2 className="text-sm tracking-[0.15em] uppercase font-semibold p-5 border-b border-white/10 bg-gold/5">
                {chart.title}
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      {chart.cols.map((col) => (
                        <th key={col} className="text-[10px] tracking-[0.2em] uppercase text-gold/80 text-left p-4 font-medium">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {chart.rows.map((row, i) => (
                      <tr key={i} className="border-b border-white/5 last:border-0">
                        {row.map((cell, j) => (
                          <td
                            key={j}
                            className={`p-4 text-sm ${j === 0 ? 'font-semibold text-gold w-20' : 'text-white/70'}`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-rich border border-white/10 p-6 md:p-8">
          <h2 className="text-sm tracking-[0.15em] uppercase font-semibold mb-5 text-gold">Fit Notes</h2>
          <ul className="space-y-2.5">
            {fitNotes.map((note, i) => (
              <li key={i} className="text-sm text-white/70 flex gap-2">
                <span className="text-gold mt-1.5 w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 text-center">
          <p className="text-xs text-white/50 mb-4">
            Need additional help with sizing? Feel free to contact us.
          </p>
          <a
            href="/contact"
            className="btn-outline-gold inline-flex px-8 py-3 text-[10px] tracking-[0.2em] uppercase font-semibold"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
}
