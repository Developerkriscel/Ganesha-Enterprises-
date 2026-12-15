import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Layers, 
  FileCheck,
  Truck,
  Palette
} from 'lucide-react';
import PageHero from '../components/PageHero';
import ServiceCard from '../components/ServiceCard';
import { services } from '../data/services';
import { useLanguage } from '../context/LanguageContext';

export default function Services({ onOpenQuote }) {
  const { tr } = useLanguage();
  const steps = [
    {
      num: "01",
      title: "Consultation & Paper Selection",
      desc: "Our printing experts review your brand guidelines and help you choose the best paper GSM, textures, and box structures for your budget."
    },
    {
      num: "02",
      title: "Design Check & Color Matching",
      desc: "Your design files undergo thorough quality checks, bleed verification, and exact Pantone color matching before sample printing."
    },
    {
      num: "03",
      title: "High-Quality Printing Execution",
      desc: "Printed using advanced Japanese UV flatbed, digital web, or Heidelberg multi-color offset machines for sharp and clear output."
    },
    {
      num: "04",
      title: "Special Finishing & Quality Check",
      desc: "Gold/silver foil stamping, 3D embossing, and laser die-cutting, followed by individual quality inspection of every finished piece."
    },
    {
      num: "05",
      title: "Safe Pan-India Delivery",
      desc: "Moisture-proof safe packaging and reliable express courier delivery to your doorstep across India."
    }
  ];
  const stepStyles = [
    { card: 'from-[#eff7ff] via-white to-white', accent: 'from-[#1f66a8] to-[#52b7d8]', badge: 'bg-[#e5f2ff] text-[#1f66a8] ring-[#c8e1f5]' },
    { card: 'from-[#effcf9] via-white to-white', accent: 'from-[#15b498] to-[#69c9bd]', badge: 'bg-[#dff8f3] text-[#0b9d8a] ring-[#b9e9df]' },
    { card: 'from-[#fff8ed] via-white to-white', accent: 'from-[#e6a11b] to-[#f2c75c]', badge: 'bg-[#fff1d2] text-[#bd7910] ring-[#f2dba7]' },
    { card: 'from-[#fff1f8] via-white to-white', accent: 'from-[#b64bc2] to-[#e276d4]', badge: 'bg-[#fae6f7] text-[#a43ab2] ring-[#efc9e9]' },
    { card: 'from-[#f0f4ff] via-white to-white', accent: 'from-[#536fc4] to-[#7d98e8]', badge: 'bg-[#e8edff] text-[#405eae] ring-[#cbd7fa]' },
  ];

  return (
    <div>
      <PageHero
        badge="Printing & Production"
        title="Corporate Merchandise &"
        highlight="Printing Station"
        // subtitle="Complete corporate stationery, custom packaging, airline uniforms, large-format event branding, and precision laser printing."
        breadcrumbs={[{ name: 'Services' }]}
      />

      {/* Services Grid */}
      <section className="py-20 bg-[#f7f9fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onQuoteRequest={onOpenQuote}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Production Workflow: The 5-Step Precision Protocol */}
      <section className="pt-16 pb-8 bg-white border-y border-[#dbe4ee]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0f2a4a] tracking-tight leading-tight">
              From Digital Design to <span className="bg-gradient-to-r from-[#1f66a8] via-[#15b498] to-[#1f66a8] bg-clip-text text-transparent">Finished Printed Product</span>
            </h2>
            <div className="flex items-center justify-center gap-2.5 pt-1">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#15b498]/60"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#15b498]"></span>
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#15b498]/60"></span>
            </div>
            <p className="text-sm text-[#56667a]">
              Every client commission follows a rigid 5-stage production roadmap to ensure zero defect rates and punctual SLA dispatch.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
            {steps.map((s, idx) => (
              <div 
                key={idx}
                className={`group relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-2xl border border-white/80 bg-gradient-to-br ${stepStyles[idx].card} p-4 shadow-[0_16px_32px_-24px_rgba(15,42,74,0.7)] ring-1 ring-[#dbe4ee] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_40px_-22px_rgba(15,42,74,0.55)]`}
              >
                <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${stepStyles[idx].accent} opacity-80 transition-opacity group-hover:opacity-100`} />
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-white/70 blur-2xl transition-transform duration-500 group-hover:scale-150" />
                <div>
                  <div className={`relative mb-4 inline-flex h-11 min-w-11 items-center justify-center rounded-xl px-2.5 font-serif text-xl font-extrabold ring-1 transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg ${stepStyles[idx].badge}`}>
                    {s.num}
                  </div>
                  <div className="mb-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[#7b8ca1]">Production stage</div>
                  <h3 className="font-serif text-base font-bold leading-snug text-[#0f2a4a] transition-colors group-hover:text-[#1f66a8]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-[#56667a]">
                    {s.desc}
                  </p>
                </div>
                <div className="relative mt-3 flex items-center gap-1.5 border-t border-[#dbe4ee]/80 pt-3 text-[9px] font-bold uppercase tracking-[0.14em] text-[#1f66a8]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#15b498]" />
                  Quality checkpoint
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Corporate Printing Showcase: directly below the workflow boxes */}
      <section className="bg-white border-t border-[#dbe4ee]">
        <div className="mx-auto w-full max-w-6xl px-4 py-4 sm:px-6">
          <div className="w-full overflow-hidden rounded-2xl border border-[#dbe4ee] bg-[#0f2a4a] shadow-[0_16px_32px_-24px_rgba(15,42,74,0.65)]">
            <video
              className="block h-auto w-full object-contain"
              controls
              playsInline
              preload="metadata"
              aria-label="Corporate printing showcase"
            >
              <source src="/videos/corporate-printing-showcase.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      {/* Emergency Turnaround Banner */}
      <section className="py-16 bg-[#0f2a4a] text-white">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#15b498]/20 text-[#15b498] text-xs font-semibold uppercase tracking-wider">
            <Clock className="w-3.5 h-3.5" />
            24-Hour Emergency Production Protocol
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold">
            Need Quick Printing? Let&apos;s Get Started!
          </h2>
          <p className="text-sm text-white/70 max-w-2xl mx-auto">
            Our Naraina facility maintains dedicated rapid-response presses for urgent roll-up standees, exhibition collaterals, executive visiting cards, and summit name badges.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => onOpenQuote("Emergency 24-Hour Turnaround")}
              className="px-8 py-3.5 rounded-full bg-[#1f66a8] hover:bg-[#1f66a8] text-[#0f2a4a] font-bold text-xs uppercase tracking-wider transition-all shadow-lg"
            >
              Trigger Priority Run
            </button>
            <a
              href="tel:9220905006"
              className="px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs uppercase tracking-wider border border-white/20 transition-all"
            >
              Call Hotline (+91 92209 05006)
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}

