import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { 
  Search, 
  Menu, 
  X, 
  ChevronDown, 
  Phone, 
  MessageSquare, 
  ArrowUpRight 
} from 'lucide-react';
import MegaMenu from './MegaMenu';
import BrandLogo from './BrandLogo';
import { company } from '../data/company';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar({ onOpenSearch, onOpenQuote }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [megaMenuType, setMegaMenuType] = useState(null);
  const headerRef = useRef(null);
  const megaCloseTimer = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useLanguage();

  const isHome = location.pathname === '/';

  const handleMegaOpen = (type = 'products') => {
    if (megaCloseTimer.current) {
      clearTimeout(megaCloseTimer.current);
      megaCloseTimer.current = null;
    }
    setMegaMenuType(type);
    setMegaMenuOpen(true);
  };

  const handleMegaClose = (delay = 250) => {
    if (megaCloseTimer.current) {
      clearTimeout(megaCloseTimer.current);
    }
    megaCloseTimer.current = setTimeout(() => {
      setMegaMenuOpen(false);
      setMegaMenuType(null);
    }, delay);
  };

  const handleMegaToggle = (e, type = 'products') => {
    e.preventDefault();
    if (megaCloseTimer.current) {
      clearTimeout(megaCloseTimer.current);
      megaCloseTimer.current = null;
    }
    setMegaMenuOpen((prev) => {
      if (prev && megaMenuType === type) {
        setMegaMenuType(null);
        return false;
      }
      setMegaMenuType(type);
      return true;
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on page navigation
  useEffect(() => {
    setMobileMenuOpen(false);
    setMegaMenuOpen(false);
    setMegaMenuType(null);
    if (megaCloseTimer.current) clearTimeout(megaCloseTimer.current);
  }, [location.pathname]);

  // Click outside and escape key listeners
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMegaMenuOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMegaMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      if (megaCloseTimer.current) clearTimeout(megaCloseTimer.current);
    };
  }, []);

  const navLinks = [
    { name: t('nav', 'home'), path: '/' },
    { name: t('nav', 'corporate'), path: '/services', hasMega: true, menuType: 'corporate' },
    { name: t('nav', 'wedding'), path: '/wedding-printing' },
    { name: t('nav', 'products'), path: '/products?category=home-and-gifts', hasMega: true, menuType: 'products' },
    { name: t('nav', 'portfolio'), path: '/portfolio' },
    { name: t('nav', 'contact'), path: '/contact' },
  ];

  const isTransparent = isHome && !scrolled;

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-10 left-0 right-0 z-40 transition-all duration-300 ${
          isTransparent
            ? 'bg-[#f7f9fc]/95 backdrop-blur-md text-[#0f2a4a] py-3 border-b border-[#dbe4ee]'
            : 'bg-[#f7f9fc]/95 backdrop-blur-md text-[#0f2a4a] py-2.5 shadow-sm border-b border-[#dbe4ee]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2">
            {/* Logo */}
            <Link to="/" className="flex items-center shrink-0 hover:scale-105 active:scale-95 transition-transform duration-300" aria-label="Ganesha Enterprises home">
              <BrandLogo compact />
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center gap-0.5">
              {navLinks.map((link) => (
                <div 
                  key={link.name} 
                  className="relative"
                  onMouseEnter={() => {
                    if (link.hasMega) {
                      handleMegaOpen(link.menuType);
                    } else {
                      if (megaCloseTimer.current) clearTimeout(megaCloseTimer.current);
                    setMegaMenuOpen(false);
                    setMegaMenuType(null);
                    }
                  }}
                  onMouseLeave={() => {
                    if (link.hasMega) {
                      handleMegaClose(250);
                    }
                  }}
                >
                  <NavLink
                    to={link.path}
                    onClick={link.menuType === 'products'
                      ? (event) => {
                          event.preventDefault();
                          setMegaMenuOpen(false);
                          setMegaMenuType(null);
                          navigate(link.path);
                        }
                      : link.hasMega && link.menuType !== 'corporate'
                        ? (event) => handleMegaToggle(event, link.menuType)
                        : undefined}
                    className={({ isActive }) =>
                        `px-2 py-2 text-[11px] font-semibold whitespace-nowrap uppercase tracking-[0.08em] transition-all duration-200 inline-flex items-center gap-1 rounded-full cursor-pointer ${
                        isActive || (link.hasMega && megaMenuOpen && megaMenuType === link.menuType)
                          ? 'text-[#15b498] bg-[#e8f4f2]'
                          : isTransparent
                            ? 'text-[#0f2a4a] hover:text-[#15b498] hover:bg-black/5'
                            : 'text-[#0f2a4a] hover:text-[#1f66a8] hover:bg-black/5'
                      }`
                    }
                  >
                    <span>{link.name}</span>
                    {link.hasMega && (
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${megaMenuOpen && megaMenuType === link.menuType ? 'rotate-180' : ''}`} />
                    )}
                  </NavLink>
                </div>
              ))}
            </nav>

            {/* Desktop Action Buttons */}
            <div className="hidden xl:flex items-center gap-1.5">
              {/* Search Trigger */}
              {/* <button
                onClick={onOpenSearch}
                aria-label="Search catalog"
                className={`p-2.5 rounded-full transition-colors ${
                  isTransparent
                    ? 'text-white hover:text-[#15b498] hover:bg-white/10'
                    : 'text-[#0f2a4a] hover:text-[#1f66a8] hover:bg-black/5'
                }`}
                title="Search Products & Services"
              >
                <Search className="w-4 h-4" />
              </button> */}

              {/* Direct Phone / WhatsApp Quick Pill */}
              <a
                href="tel:9220905006"
                className={`hidden xl:inline-flex items-center gap-1 whitespace-nowrap shrink-0 px-2.5 py-1.5 rounded-full text-[11px] font-semibold transition-all ${
                  isTransparent
                    ? 'text-[#0f2a4a] bg-white border border-[#dbe4ee] hover:border-[#15b498]'
                    : 'text-[#0f2a4a] bg-white border border-[#dbe4ee] hover:border-[#1f66a8]'
                }`}
              >
                <Phone className="w-3.5 h-3.5 text-[#15b498]" />
                <span>+91 92209 05006</span>
              </a>

              {/* Request a Quote CTA */}
              <button
                onClick={() => onOpenQuote()}
                className="px-3 py-2 whitespace-nowrap shrink-0 rounded-full bg-[#1f66a8] text-white text-[11px] font-semibold uppercase tracking-[0.08em] hover:bg-[#19558f] transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 flex items-center gap-1"
              >
                <span>{t('actions', 'quote')}</span>
              </button>
            </div>

            {/* Mobile Actions & Hamburger */}
            <div className="flex items-center gap-2 xl:hidden">
              {/* <button
                onClick={onOpenSearch}
                aria-label="Search"
                className={`p-2 rounded-full transition-colors ${
                  isTransparent ? 'text-white hover:bg-white/10' : 'text-[#0f2a4a] hover:bg-black/5'
                }`}
              >
                <Search className="w-5 h-5" />
              </button> */}

              <button
                onClick={() => onOpenQuote()}
                className="px-3 py-1.5 rounded-full bg-[#1f66a8] text-white text-[11px] font-semibold uppercase tracking-wider shadow-sm"
              >
                {t('actions', 'shortQuote')}
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle Menu"
                className="p-2 rounded-xl text-[#0f2a4a] hover:bg-black/5 transition-colors"
              >
                
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mega Menu Dropdown */}
        <MegaMenu 
          isOpen={megaMenuOpen} 
          menuType={megaMenuType}
          onClose={() => { setMegaMenuOpen(false); setMegaMenuType(null); }}
          onMouseEnter={() => handleMegaOpen(megaMenuType)}
          onMouseLeave={() => handleMegaClose(250)}
        />
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-drawer fixed inset-0 z-30 bg-[#f7f9fc] pt-16 pb-4 px-4 overflow-y-auto xl:hidden animate-fadeIn">
          <div className="flex flex-col space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#1f66a8] font-semibold border-b border-[#dbe4ee] pb-2">
              {t('actions', 'navigation')}
            </span>

            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                `text-base font-serif font-bold py-1.5 border-b border-[#e6edf5] flex items-center justify-between ${
                    isActive ? 'text-[#1f66a8]' : 'text-[#0f2a4a]'
                  }`
                }
              >
                <span>{link.name}</span>
                <ArrowUpRight className="w-4 h-4 opacity-50" />
              </NavLink>
            ))}

            <div className="pt-3 space-y-2">
              <a
                href={company.contact.whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 rounded-xl bg-[#25D366] text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-md"
              >
                <MessageSquare className="w-4 h-4" />
                WhatsApp Us
              </a>

              <a
                href={`tel:${company.contact.phone.replace(/[^0-9]/g, '')}`}
                className="w-full py-2.5 rounded-xl bg-white border border-[#dbe4ee] text-[#0f2a4a] font-semibold text-xs flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#1f66a8]" />
                Call Now
              </a>

            </div>

            <div className="pt-3 text-[10px] text-[#56667a] space-y-0.5">
              <p className="font-semibold text-[#0f2a4a]">{company.name}</p>
              <p>{company.contact.address.line1}, {company.contact.address.city}</p>
              <p>{company.contact.email}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

