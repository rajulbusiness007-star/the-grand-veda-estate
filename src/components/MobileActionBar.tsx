import React, { useState } from 'react';
import { HOTEL_CONFIG } from '../data/hotelData';
import { Phone, MessageCircle, Calendar, Sparkles, X } from 'lucide-react';

interface MobileActionBarProps {
  onOpenBooking: () => void;
  onOpenEnquiry: () => void;
}

export const MobileActionBar: React.FC<MobileActionBarProps> = ({
  onOpenEnquiry,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <aside
      aria-label="Quick mobile booking actions"
      className="fixed bottom-5 right-4 z-40 lg:hidden flex flex-col items-end gap-2.5 pb-[env(safe-area-inset-bottom)]"
    >
      {/* Expanded Action Menu */}
      {isOpen && (
        <div className="flex flex-col items-end gap-2 mb-1 animate-in fade-in slide-in-from-bottom-2 duration-200">
          {/* Call Front Desk */}
          <a
            href={`tel:${HOTEL_CONFIG.phone}`}
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#173D32] text-white border border-[#C6A15B]/50 shadow-xl hover:bg-[#0E2921] transition-all text-xs font-semibold whitespace-nowrap"
          >
            <span>Call Front Desk</span>
            <Phone className="w-4 h-4 text-[#C6A15B] shrink-0" />
          </a>

          {/* Direct WhatsApp */}
          <a
            href={`https://wa.me/${HOTEL_CONFIG.whatsappNumber}?text=Hello%20The%20Grand%20Veda,%20I%20would%20like%20to%20enquire%20about%20booking`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-emerald-800 text-white border border-emerald-400/40 shadow-xl hover:bg-emerald-700 transition-all text-xs font-semibold whitespace-nowrap"
          >
            <span>WhatsApp</span>
            <MessageCircle className="w-4 h-4 text-emerald-300 shrink-0" />
          </a>

          {/* Enquire / Book */}
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              onOpenEnquiry();
            }}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#C6A15B] text-[#173D32] border border-[#E6C280] shadow-xl hover:bg-[#D4AF37] transition-all text-xs font-bold whitespace-nowrap"
          >
            <span>Enquire / Book</span>
            <Calendar className="w-4 h-4 text-[#173D32] shrink-0" />
          </button>
        </div>
      )}

      {/* Single Floating Trigger Button on Right Side */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close quick actions' : 'Open quick booking actions'}
        className="h-13 px-4 rounded-full bg-[#173D32] text-[#FAF7F2] border-2 border-[#C6A15B] shadow-[0_10px_28px_rgba(14,41,33,0.45)] hover:bg-[#0E2921] active:scale-95 transition-all flex items-center gap-2 text-xs font-bold tracking-wide"
      >
        {isOpen ? (
          <>
            <X className="w-4 h-4 text-[#C6A15B] shrink-0" />
            <span>Close</span>
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4 text-[#C6A15B] shrink-0" />
            <span>Book / Contact</span>
          </>
        )}
      </button>
    </aside>
  );
};
