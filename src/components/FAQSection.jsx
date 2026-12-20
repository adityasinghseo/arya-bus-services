import React from 'react';
import { ChevronDown, Phone } from 'lucide-react';
import WhatsAppIcon from './icons/WhatsAppIcon';
import { ATS_DISPLAY_PHONE, ATS_PHONE, getWhatsAppUrl } from '../utils/whatsapp';

export default function FAQSection() {
  const faqs = [
    {
      q: "What bus sizes and seating capacities are available?",
      a: "We offer 28 verified vehicles for bus on rent across four categories: Luxury Force Travellers (17, 20 & 22 seater), Mid-size Luxury Buses (26, 27 & 29 seater), Business Class Coaches (33 seater), and Large Semi-Volvo / Deluxe Coaches (49, 51, 53 & 61 seater)."
    },
    {
      q: "Are both AC and Non-AC buses available?",
      a: "Yes. Most of our fleet is equipped with dual air-conditioning and pushback reclining seats, and we also offer Non-AC options for budget group trips and specific routes. You can filter by AC / Non-AC on our Fleet page."
    },
    {
      q: "Are the bus photos on the website real?",
      a: "Yes. Every vehicle listing displays actual exterior and interior photographs along with the commercial registration number so you know exactly which coach is dispatched for your trip."
    },
    {
      q: "Do you offer bus on rent in Delhi, Gurgaon, Noida & Faridabad?",
      a: "Yes. We provide pickup across Delhi, Gurgaon (Gurugram), Noida, Greater Noida, and Faridabad for weddings, corporate events, pilgrimages (Haridwar, Rishikesh, Ayodhya, Varanasi), and hill station routes (Mussoorie, Nainital) with valid commercial permits."
    },
    {
      q: "How do I get a price quote and confirm a booking?",
      a: "Submit the quick enquiry form, message us on WhatsApp, or call +91 75005 91700 with your travel dates, pickup city, destination, and passenger count. Our team will share availability and a clear quote before confirmation."
    },
    {
      q: "Do you provide buses for weddings and corporate events?",
      a: "Yes. We arrange punctual guest shuttles, baraat convoys, airport/railway station pickups, corporate offsites, and multi-day group tours with experienced, uniformed drivers."
    }
  ];

  return (
    <section className="py-14 sm:py-18 bg-gray-50/70 border-t border-b border-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-10">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#FF7900] block mb-1">
            QUICK ANSWERS
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-gray-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            Helpful details about our fleet, permits, and booking process.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((item, idx) => (
            <details
              key={idx}
              className="group rounded-2xl bg-white border border-gray-200/80 shadow-sm open:border-orange-200 open:shadow-md transition-all"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 py-4 text-sm font-bold text-gray-900">
                <span>{item.q}</span>
                <ChevronDown className="w-4 h-4 text-[#FF7900] shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-5 pb-4 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                {item.a}
              </div>
            </details>
          ))}
        </div>

        <div className="mt-8 text-center flex flex-wrap items-center justify-center gap-3">
          <a
            href={`tel:+${ATS_PHONE}`}
            className="px-5 py-2.5 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-gray-900 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#FF7900]" />
            <span>Call {ATS_DISPLAY_PHONE}</span>
          </a>
          <a
            href={getWhatsAppUrl("Hello Arya Tourist Service, I have a question about booking a tourist bus.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-orange-gradient px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
          >
            <WhatsAppIcon className="w-4 h-4" fill="white" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
