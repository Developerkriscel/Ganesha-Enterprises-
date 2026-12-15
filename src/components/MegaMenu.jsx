import React from 'react';
import { Link } from 'react-router-dom';
import { productCategories } from '../data/products';

const corporateSections = [
  {
    title: 'Business Essentials',
    description: 'Corporate stationery, office printing, and everyday brand essentials.',
    items: [
      'Visiting Cards',
      'Posters & Marketing',
      'Letterheads & Notebooks',
      'Office Supplies',
      'UV & Foiling Stickers / Cards',
      'Paper Carry Bags',
      'Booklets & Catalogues'
    ]
  }
];

const corporateItemPaths = {
  'Visiting Cards': '/products?category=business-essentials&sub=Visiting%20Cards',
  'Posters & Marketing': '/products?category=business-essentials&sub=Posters%20%26%20Marketing',
  'Letterheads & Notebooks': '/products?category=business-essentials&sub=Letterheads%20%26%20Notebooks',
  'Office Supplies': '/products?category=business-essentials&sub=Office%20Supplies',
  'UV & Foiling Stickers / Cards': '/services/premium-finishing-embossing',
  'Paper Carry Bags': '/services/custom-canvas-jute-polyester-bags',
  'Booklets & Catalogues': '/services/books-photo-products'
};

export default function MegaMenu({ isOpen, menuType = 'products', onClose, onMouseEnter, onMouseLeave }) {
  if (!isOpen) return null;

  return (
    <div 
      className={`absolute top-full bg-[#f7f9fc] border border-[#dbe4ee] shadow-2xl z-50 transition-all duration-300 animate-fadeIn ${menuType === 'corporate' ? 'left-[clamp(2.5rem,22vw,26rem)] w-[min(92vw,360px)] rounded-b-2xl px-5 lg:px-6 py-2' : 'left-0 w-full px-6 lg:px-12 py-8'}`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="max-w-7xl mx-auto">
        <div className={menuType === 'corporate'
          ? 'grid grid-cols-1 gap-6 xl:gap-8'
          : 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 xl:gap-8'}>
          {/* Category Columns */}
          {menuType === 'corporate' ? corporateSections.map((section) => (
            <div key={section.title} className="max-w-[420px] space-y-1">
              <Link
                to="/services/corporate-office-printing"
                onClick={onClose}
                className="font-serif text-base font-bold leading-tight text-[#0f2a4a] hover:text-[#1f66a8] hover:underline cursor-pointer transition-colors block border-b border-[#dbe4ee] pb-1"
              >
                {section.title}
              </Link>
              <ul className="grid grid-cols-1 gap-y-1 text-xs leading-tight text-[#56667a]">
                {section.items.map((item) => (
                  <li key={item}>
                    <Link
                      to={corporateItemPaths[item] || '/services/corporate-office-printing'}
                      onClick={onClose}
                      className="hover:text-[#0f2a4a] hover:translate-x-1 inline-block transition-all"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )) : productCategories.filter(c => c.id !== 'all' && c.id !== 'business-essentials').map((cat) => (
            <div key={cat.id} className="space-y-3">
              <Link
                to={`/products?category=${cat.id}`}
                onClick={onClose}
                className="font-serif text-sm font-bold text-[#0f2a4a] hover:text-[#1f66a8] transition-colors block border-b border-[#dbe4ee] pb-2"
              >
                {cat.name}
              </Link>
              <ul className="space-y-2 text-xs text-[#56667a]">
                {cat.subcategories?.map((sub, idx) => {
                  const isWedding = sub === 'Wedding Printing';
                  const targetUrl = isWedding
                    ? '/wedding-printing'
                    : `/products?category=${cat.id}&sub=${encodeURIComponent(sub)}`;

                  return (
                    <li key={idx}>
                      <Link
                        to={targetUrl}
                        onClick={onClose}
                        className="hover:text-[#0f2a4a] hover:translate-x-1 inline-block transition-all"
                      >
                        {sub}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
}
