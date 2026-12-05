import React, { useState } from 'react';
import { ArrowRight, ChevronDown, MessageSquare } from 'lucide-react';
import PageHero from '../components/PageHero';

const offerings = [
  { title: 'Invitations & RSVP Cards', description: 'Elegant wedding invitations, inserts, RSVP cards, and envelopes with coordinated finishes.', image: '/images/wedding-invitations-rsvp-suite.png' },
  { title: 'Wedding Stationery & Signage', description: 'Welcome boards, seating charts, menus, table numbers, and directional signage.', image: '/images/wedding-stationery-signage.png' },
  { title: 'Wedding Gifts & Hampers', description: 'Personalised tags, thank-you cards, gift boxes, and memorable guest keepsakes.', image: '/images/wedding-gifts-hampers.png' },
  { title: 'Day-of Stationery', description: 'Premium photo albums, programs, vow cards, and day-of stationery for a polished celebration.', image: '/images/day-of-wedding-stationery.png' },
];

export default function WeddingPrinting({ onOpenQuote }) {
  const [expandedOffering, setExpandedOffering] = useState(null);

  return (
    <div>
      <PageHero
        badge="Wedding Printing"
        title="Print Every Moment"
        highlight="Beautifully"
        // subtitle="Thoughtful wedding stationery, signage, and keepsakes designed, printed, and finished as one cohesive celebration suite."
        breadcrumbs={[{ name: 'Wedding Printing' }]}
        image="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1600&auto=format&fit=crop"
      >
        <button
          onClick={() => onOpenQuote('Wedding Printing')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1f66a8] text-white text-xs font-bold uppercase tracking-wider shadow-lg hover:-translate-y-0.5 transition-transform"
        >
          Start Your Suite <ArrowRight className="w-4 h-4" />
        </button>
      </PageHero>

      <section className="py-16 sm:py-20 bg-[#f7f9fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8">
            <div className="space-y-2.5">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0f2a4a] tracking-tight leading-tight">
                Everything Your Celebration <span className="bg-gradient-to-r from-[#1f66a8] via-[#15b498] to-[#1f66a8] bg-clip-text text-transparent">Needs & Cherishes</span>
              </h2>
              <div className="flex items-center gap-2 pt-0.5">
                <span className="h-[2px] w-10 bg-[#15b498] rounded-full"></span>
                <span className="h-px w-6 bg-[#dbe4ee] rounded-full"></span>
              </div>
            </div>
            <p className="text-sm text-[#56667a] max-w-md sm:text-right">One studio for the details guests touch, read, and remember.</p>
          </div>

          <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {offerings.map((item, index) => (
              <article
                key={item.title}
                className={`group relative h-fit self-start overflow-hidden rounded-2xl border p-5 shadow-[0_12px_30px_-18px_rgba(15,42,74,0.5)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_22px_45px_-18px_rgba(15,42,74,0.55)] ${[
                  'border-[#b9d9ef] bg-gradient-to-br from-white via-white to-[#edf6fc]',
                  'border-[#b8e4da] bg-gradient-to-br from-white via-white to-[#eefbf7]',
                  'border-[#ead1b8] bg-gradient-to-br from-white via-white to-[#fff7ef]',
                  'border-[#d6c8ef] bg-gradient-to-br from-white via-white to-[#f7f2ff]'
                ][index]}`}
              >
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-white/60 transition-transform duration-500 group-hover:scale-150" />
                {item.image && (
                  <div className="relative -mx-5 mt-[-1.25rem] mb-4 h-64 overflow-hidden sm:h-72 lg:h-80">
                    <img src={item.image} alt={`${item.title} wedding printing`} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f2a4a]/85 via-[#0f2a4a]/15 to-transparent" />
                    <h3 className="absolute inset-x-5 bottom-5 font-serif text-xl font-bold leading-tight text-white drop-shadow-md transition-transform duration-300 group-hover:-translate-y-1">{item.title}</h3>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setExpandedOffering(expandedOffering === index ? null : index)}
                  aria-expanded={expandedOffering === index}
                  className="relative mt-1 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#1f66a8] transition-colors hover:text-[#0b9d8a]"
                >
                  View details
                  <ChevronDown className={`h-4 w-4 transition-transform ${expandedOffering === index ? 'rotate-180' : ''}`} />
                </button>
                {expandedOffering === index && (
                  <p className="relative mt-2 text-sm leading-6 text-[#56667a]">{item.description}</p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 bg-[#0f2a4a] text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold">Let&apos;s Make Your Wedding Special</h2>
          <p className="mt-2 text-sm text-white/70">Beautiful invitations and personalised stationery to make your special day unforgettable.</p>
          <button onClick={() => onOpenQuote('Wedding Printing')} className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#15b498] text-[#0f2a4a] text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors">
            <MessageSquare className="w-4 h-4" /> Request a quote
          </button>
        </div>
      </section>

    </div>
  );
}
