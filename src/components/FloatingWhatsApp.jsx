import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { company } from '../data/company';

function WhatsAppIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.53 0 .2 5.32.2 11.88c0 2.1.55 4.15 1.6 5.96L.1 24l6.3-1.65a11.87 11.87 0 0 0 5.68 1.45h.01c6.55 0 11.88-5.32 11.88-11.88 0-3.17-1.23-6.15-3.45-8.44ZM12.09 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.64-.23-.37a9.87 9.87 0 1 1 8.37 4.62Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.64-2.06-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.09 4.49.71.31 1.27.5 1.7.64.72.23 1.38.2 1.9.12.58-.09 1.76-.72 2.01-1.41.25-.69.25-1.28.17-1.41-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="fixed bottom-4 right-0 sm:bottom-6 z-40 flex items-center"
      aria-label="WhatsApp quick access"
    >
      {/* Slim edge toggle shown when collapsed */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        tabIndex={isOpen ? -1 : 0}
        aria-expanded={isOpen}
        aria-hidden={isOpen}
        aria-label="Open WhatsApp button"
        title="WhatsApp"
        className={`flex flex-col items-center justify-center gap-0.5 w-7 h-11 sm:w-8 sm:h-12 rounded-l-xl bg-gradient-to-b from-[#25D366] to-[#18b957] text-white border border-r-0 border-white/25 shadow-[-4px_6px_16px_rgba(37,211,102,0.32)] hover:w-8 sm:hover:w-9 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] ${
          isOpen
            ? 'absolute right-0 translate-x-full opacity-0 pointer-events-none'
            : 'relative translate-x-0 opacity-100 pointer-events-auto'
        }`}
      >
        <span className="absolute -top-0.5 -left-0.5 flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full rounded-full bg-white/80 animate-ping" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
        </span>
        <ChevronLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
      </button>

      {/* Compact WhatsApp button drawer when open */}
      <div
        className={`flex items-center rounded-l-full bg-gradient-to-r from-[#25D366] to-[#18b957] text-white border border-r-0 border-white/25 shadow-[-6px_10px_24px_rgba(37,211,102,0.35)] transition-all duration-300 ease-out origin-right ${
          isOpen
            ? 'relative translate-x-0 opacity-100 pointer-events-auto'
            : 'absolute right-0 translate-x-full opacity-0 pointer-events-none'
        }`}
        aria-hidden={!isOpen}
      >
        <a
          href={company.contact.whatsappLink}
          target="_blank"
          rel="noreferrer"
          tabIndex={isOpen ? 0 : -1}
          aria-label="Chat on WhatsApp"
          className="flex items-center gap-2 pl-1.5 pr-2 py-1.5 sm:pl-2 sm:pr-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-l-full"
        >
          <span className="inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#25D366] shadow-sm transition-transform duration-200 group-hover:scale-105 group-active:scale-95">
            <WhatsAppIcon className="h-5 w-5" />
          </span>
          <span className="text-xs font-semibold tracking-wide whitespace-nowrap pr-0.5">
            WhatsApp
          </span>
        </a>

        <button
          type="button"
          onClick={() => setIsOpen(false)}
          tabIndex={isOpen ? 0 : -1}
          aria-expanded={true}
          aria-label="Close WhatsApp button"
          title="Hide"
          className="flex items-center justify-center h-9 w-7 sm:h-10 sm:w-7 border-l border-white/25 text-white/90 hover:text-white hover:bg-black/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
