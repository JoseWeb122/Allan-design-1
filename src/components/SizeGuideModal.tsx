'use client';

import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SizeGuideModalProps {
  open: boolean;
  onClose: () => void;
}

const sizeCharts = {
  tops: {
    title: 'Tops - Mens & Unisex',
    rows: [
      { size: 'S', chest: '34-36', waist: '28-30' },
      { size: 'M', chest: '38-40', waist: '31-33' },
      { size: 'L', chest: '42-44', waist: '34-36' },
      { size: 'XL', chest: '46-48', waist: '37-39' },
      { size: 'XXL', chest: '50-52', waist: '40-42' },
    ],
  },
  womensTops: {
    title: 'Tops - Womens',
    rows: [
      { size: 'XS', chest: '30-32', waist: '23-25' },
      { size: 'S', chest: '33-34', waist: '26-27' },
      { size: 'M', chest: '35-37', waist: '28-30' },
      { size: 'L', chest: '38-40', waist: '31-33' },
      { size: 'XL', chest: '41-43', waist: '34-36' },
    ],
  },
  bottoms: {
    title: 'Bottoms',
    rows: [
      { size: 'S', waist: '28-30', hip: '34-36' },
      { size: 'M', waist: '31-33', hip: '37-39' },
      { size: 'L', waist: '34-36', hip: '40-42' },
      { size: 'XL', waist: '37-39', hip: '43-45' },
    ],
  },
};

export default function SizeGuideModal({ open, onClose }: SizeGuideModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 animate-fade-in">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-rich border border-gold/20 w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-scale-in">
        <div className="sticky top-0 bg-rich border-b border-gold/10 flex items-center justify-between p-5">
          <div>
            <h3 className="text-base tracking-[0.2em] uppercase font-semibold">Size Guide</h3>
            <p className="text-xs text-white/50 mt-1">All measurements in inches</p>
          </div>
          <button
            onClick={onClose}
            className="text-white/70 hover:text-gold transition-colors"
            aria-label="Close size guide"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>
        <div className="p-5 md:p-8 space-y-8">
          {Object.values(sizeCharts).map((chart) => (
            <div key={chart.title}>
              <h4 className="text-xs tracking-[0.2em] uppercase text-gold font-semibold mb-3">
                {chart.title}
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left py-2.5 text-[10px] tracking-[0.2em] uppercase text-white/60 font-medium">
                        Size
                      </th>
                      {Object.keys(chart.rows[0])
                        .filter((k) => k !== 'size')
                        .map((key) => (
                          <th
                            key={key}
                            className="text-left py-2.5 text-[10px] tracking-[0.2em] uppercase text-white/60 font-medium capitalize"
                          >
                            {key} (in)
                          </th>
                        ))}
                    </tr>
                  </thead>
                  <tbody>
                    {chart.rows.map((row) => (
                      <tr key={row.size} className="border-b border-white/5">
                        <td className="py-2.5 font-medium text-gold">{row.size}</td>
                        {Object.entries(row)
                          .filter(([k]) => k !== 'size')
                          .map(([key, value]) => (
                            <td key={key} className="py-2.5 text-white/80">
                              {value}
                            </td>
                          ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}

          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-gold font-semibold mb-3">
              Fit Notes
            </h4>
            <ul className="space-y-2 text-sm text-white/70 leading-relaxed">
              <li>• Oversized styles are designed for a relaxed fit. Size down for a more tailored look.</li>
              <li>• Heavyweight fleece may shrink slightly after wash (approximately 2-3%).</li>
              <li>• For between sizes, we recommend sizing up for comfort.</li>
              <li>• All measurements are approximate and measured flat.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper for cn import
function cnImportWorkaround() {
  return cn;
}
