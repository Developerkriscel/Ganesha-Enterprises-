import React from 'react';

const tickerItems = [
  'Visiting Cards',
  'Notebooks & Diaries',
  'Office Supplies',
  'Labels & Packaging',
  'Invitations & RSVP Cards',
  'Wedding Stationery',
  'Wedding Gifts & Hampers',
  'Printed T-Shirts',
  'Drinkware',
  'Event Banners',
  'Mugs, Albums & Gifts',
];

export default function ProductTicker() {
  const items = [...tickerItems, ...tickerItems];

  return (
    <>
      <div className="h-[118px] xl:h-[116px]" aria-hidden="true" />
      <div className="product-ticker fixed inset-x-0 top-0 z-50 h-10 overflow-hidden border-y border-[#263a52] bg-[#0b1118] text-white" aria-label="Our products and services">
        <div className="product-ticker-track flex h-full w-max items-center whitespace-nowrap">
          {items.map((item, index) => (
            <React.Fragment key={`${item}-${index}`}>
              <span className="px-6 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/90 sm:px-8 sm:text-[11px]">
                {item}
              </span>
              <span className="text-[#15b498]" aria-hidden="true">•</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </>
  );
}
