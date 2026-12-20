import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Phone, ArrowLeft } from 'lucide-react';
import WhatsAppIcon from '../components/icons/WhatsAppIcon';
import { ATS_DISPLAY_PHONE, ATS_PHONE, getWhatsAppUrl } from '../utils/whatsapp';

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-20 sm:pt-24 bg-white text-gray-900">
      {/* Header */}
      <div className="bg-gray-900 text-white py-12 sm:py-16 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#FF7900] text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Arya Tourist Service</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight mb-2">
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-gray-300">
            Last updated: December 20, 2026
          </p>
        </div>
      </div>

      {/* Content */}
      <section className="py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm text-gray-700 leading-relaxed">
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-2">
              1. Information We Collect
            </h2>
            <p>
              When you fill out an enquiry form on <strong>aryabusservice.com</strong>, you may provide your name, phone number, pickup location, destination, travel date, number of passengers, and vehicle preference.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-2">
              2. How Your Enquiry Details Are Sent
            </h2>
            <p>
              Our website does <strong>not</strong> store your form submissions in a website database. Submitting an enquiry form formats your details into a message and opens WhatsApp so you can send it directly to Arya Tourist Service. Information sent via WhatsApp is also subject to WhatsApp&rsquo;s privacy policy.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-2">
              3. How We Use Your Information
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>To check vehicle availability and share a bus rental quote.</li>
              <li>To coordinate pickup points, routes, and booking confirmations.</li>
              <li>To respond to calls, WhatsApp messages, and customer support requests.</li>
            </ul>
            <p className="mt-2">
              We do not sell, rent, or trade your personal information to third parties for marketing.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-2">
              4. Advertising &amp; Measurement (Google Ads)
            </h2>
            <p>
              We use Google Ads conversion tracking (<code>gtag.js</code>) to measure when visitors click a call button, click a WhatsApp link, or submit an enquiry form. Google may use cookies or similar technologies to measure ad performance in accordance with{' '}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FF7900] hover:underline font-medium"
              >
                Google&rsquo;s Privacy Policy
              </a>.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-2">
              5. Your Choices &amp; Contact
            </h2>
            <p className="mb-4">
              If you have questions about this Privacy Policy or would like us to stop contacting you regarding an enquiry, please reach out directly:
            </p>
            <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-3">
              <div className="font-bold text-gray-900">Arya Tourist Service</div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`tel:+${ATS_PHONE}`}
                  className="btn-orange-gradient px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call {ATS_DISPLAY_PHONE}</span>
                </a>
                <a
                  href={getWhatsAppUrl("Hello Arya Tourist Service, I have a question regarding your privacy policy.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 fill-white" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF7900] hover:text-[#FF3D18]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
