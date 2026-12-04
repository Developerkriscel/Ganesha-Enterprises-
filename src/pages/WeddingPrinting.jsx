import React from 'react';
import { ArrowRight, Heart, MessageSquare } from 'lucide-react';
import PageHero from '../components/PageHero';

const offerings = [
  { title: 'Invitations & RSVP Cards', description: 'Elegant wedding invitations, inserts, RSVP cards, and envelopes with coordinated finishes.' },
  { title: 'Wedding Stationery & Signage', description: 'Welcome boards, seating charts, menus, table numbers, and directional signage.' },
  { title: 'Wedding Gifts & Hampers', description: 'Personalised tags, thank-you cards, gift boxes, and memorable guest keepsakes.' },
  { title: 'Day-of Stationery', description: 'Premium photo albums, programs, vow cards, and day-of stationery for a polished celebration.' },
];

export default function WeddingPrinting({ onOpenQuote }) {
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

      <section className="py-12 sm:py-16 bg-[#f7f9fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-2.5">
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0f2a4a] tracking-tight leading-tight">
                Everything Your Celebration <span className="bg-gradient-to-r from-[#1f66a8] via-[#15b498] to-[#1f66a8] bg-clip-text text-transparent">Needs & Cherishes</span>
              </h2>
              <div className="flex items-center gap-2 pt-0.5">
                <span className="h-[2px] w-10 bg-[#15b498] rounded-full"></span>
                <span className="h-px w-6 bg-[#dbe4ee] rounded-full"></span>
              </div>
            </div>
            <p className="text-sm text-[#56667a] max-w-md">One studio for the details guests touch, read, and remember.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {offerings.map((item, index) => (
              <article
                key={item.title}
                className={`group relative overflow-hidden rounded-2xl border p-5 shadow-[0_12px_30px_-18px_rgba(15,42,74,0.5)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_22px_45px_-18px_rgba(15,42,74,0.55)] ${[
                  'border-[#b9d9ef] bg-gradient-to-br from-white via-white to-[#edf6fc]',
                  'border-[#b8e4da] bg-gradient-to-br from-white via-white to-[#eefbf7]',
                  'border-[#ead1b8] bg-gradient-to-br from-white via-white to-[#fff7ef]',
                  'border-[#d6c8ef] bg-gradient-to-br from-white via-white to-[#f7f2ff]'
                ][index]}`}
              >
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-white/60 transition-transform duration-500 group-hover:scale-150" />
                <div className="relative mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-[#dbe4ee] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#15b498]">
                  <Heart className="h-5 w-5 text-[#1f66a8] transition-colors group-hover:text-white" />
                </div>
                <h3 className="relative font-serif text-lg font-bold leading-tight text-[#0f2a4a] transition-colors group-hover:text-[#1f66a8]">{item.title}</h3>
                <p className="relative mt-3 text-sm leading-6 text-[#56667a]">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 bg-[#0f2a4a] text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold">Let’s plan your wedding print suite</h2>
          <p className="mt-2 text-sm text-white/70">Share your date, quantity, and style. We’ll recommend the right papers, finishes, and timeline.</p>
          <button onClick={() => onOpenQuote('Wedding Printing')} className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#15b498] text-[#0f2a4a] text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors">
            <MessageSquare className="w-4 h-4" /> Request a quote
          </button>
        </div>
      </section>

    </div>
  );
}
