import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { COMPANY, waLink, DEFAULT_WA_TEXT } from '../data/company';

/**
 * High-converting persistent floating WhatsApp widget.
 * Designed for paid traffic (Google Ads) and organic high-intent B2B buyers.
 *
 * Features:
 * - Direct deep link to official WhatsApp: https://wa.me/8617361058693
 * - Contextual prefilled greeting with page ref attribution
 * - Fires GA4 / GTM 'whatsapp_click' conversion event on interaction
 * - Responsive: prominent pill on desktop, unobtrusive floating button on mobile
 * - Dismissible message bubble with 24h local storage memory
 */
export default function FloatingWhatsApp() {
  const [bubbleDismissed, setBubbleDismissed] = useState(false);
  const [mobileBarActive, setMobileBarActive] = useState(false);

  useEffect(() => {
    try {
      const dismissed = window.localStorage.getItem('tm_wa_bubble_dismissed');
      if (dismissed && Date.now() - parseInt(dismissed, 10) < 24 * 3600 * 1000) {
        setBubbleDismissed(true);
      }
    } catch (e) {}

    const handleScroll = () => {
      // Sync with MobileQuoteBar scroll threshold (520px)
      setMobileBarActive(window.scrollY > 520);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const dismissBubble = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setBubbleDismissed(true);
    try {
      window.localStorage.setItem('tm_wa_bubble_dismissed', String(Date.now()));
    } catch (err) {}
  };

  const handleClick = () => {
    if (typeof window !== 'undefined' && typeof window.tmTrack === 'function') {
      window.tmTrack('whatsapp_click', {
        label: 'floating_widget',
        page: window.location.pathname,
      });
    }
  };

  const waHref = waLink(DEFAULT_WA_TEXT);

  return (
    <aside
      aria-label="Contact via WhatsApp"
      className={`fixed z-50 transition-all duration-300 ease-out right-4 sm:right-6 ${
        mobileBarActive ? 'bottom-20 md:bottom-6' : 'bottom-5 md:bottom-6'
      }`}
    >
      <div className="relative flex items-center group">
        {/* Expandable desktop callout bubble */}
        {!bubbleDismissed && (
          <div className="hidden md:flex items-center gap-2 bg-white/95 backdrop-blur-md text-slate-800 text-xs font-medium pl-3.5 pr-2 py-2 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.12)] border border-slate-200/80 mr-3 animate-fade-in transition-all">
            <span className="flex h-2 w-2 relative shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>
              Chat with an <strong className="text-slate-900 font-semibold">SMT Engineer</strong> on WhatsApp
            </span>
            <button
              type="button"
              onClick={dismissBubble}
              className="p-1 text-slate-400 hover:text-slate-600 rounded-full transition-colors ml-1"
              aria-label="Dismiss message"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* WhatsApp Floating Action Button */}
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleClick}
          aria-label={`Chat with Tenmay on WhatsApp: ${COMPANY.whatsappDisplay}`}
          className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white shadow-[0_4px_16px_rgba(37,211,102,0.4)] hover:shadow-[0_6px_24px_rgba(37,211,102,0.6)] hover:scale-105 active:scale-95 transition-all duration-200"
        >
          <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 fill-current" />
        </a>
      </div>
    </aside>
  );
}
