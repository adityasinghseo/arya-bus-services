import React from 'react';
import { Phone } from 'lucide-react';
import WhatsAppIcon from './icons/WhatsAppIcon';
import { ATS_PHONE, getWhatsAppUrl } from '../utils/whatsapp';

export default function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2.5">
      {/* Fixed Call Now Button */}
      <a
        href={`tel:+${ATS_PHONE}`}
        className="flex items-center gap-2 h-12 sm:h-14 px-4 sm:px-5 rounded-full bg-gradient-to-r from-[#FF7900] to-[#FF3D18] hover:brightness-105 text-white font-bold text-xs sm:text-sm shadow-xl shadow-orange-900/25 transition-all duration-200 active:scale-95 focus:outline-none ring-2 ring-white/80"
        aria-label="Call Arya Tourist Service at +91 75005 91700"
        title="Call Now (+91 75005 91700)"
      >
        <Phone className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
        <span>Call Now</span>
      </a>

      {/* Fixed WhatsApp Button */}
      <a
        href={getWhatsAppUrl("Hello Arya Tourist Service, I would like to enquire about a bus on rent.")}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white shadow-xl shadow-green-900/25 transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none ring-2 ring-white/80"
        aria-label="Chat with Arya Tourist Service on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7 fill-white" />
      </a>
    </div>
  );
}
