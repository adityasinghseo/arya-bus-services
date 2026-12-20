import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin, Phone, Bus, Users, ShieldCheck, CheckCircle2,
  ArrowRight, Calendar, User, Navigation, Send, ChevronDown
} from 'lucide-react';
import WhatsAppIcon from '../components/icons/WhatsAppIcon';
import { ATS_DISPLAY_PHONE, ATS_PHONE, createVehicleEnquiryMessage, getWhatsAppUrl } from '../utils/whatsapp';

export default function DelhiNcrPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    city: 'Delhi',
    destination: '',
    journeyDate: '',
    passengers: '',
    vehicleCategory: '33 Seater Business Class Coach'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim()) return;

    const msg =
      `*BUS ON RENT ENQUIRY (DELHI NCR) - ARYA TOURIST SERVICE*\n\n` +
      `Full Name: ${formData.fullName.trim()}\n` +
      `Mobile Number: ${formData.phone.trim()}\n` +
      `Pickup City: ${formData.city}\n` +
      `Destination: ${formData.destination.trim() || 'Not specified'}\n` +
      `Journey Date: ${formData.journeyDate || 'Flexible'}\n` +
      `Passengers: ${formData.passengers.trim() || 'Not specified'}\n` +
      `Vehicle Category: ${formData.vehicleCategory}\n\n` +
      `Please share availability and best quote.`;

    window.open(getWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  const serviceAreas = [
    {
      city: "Delhi",
      subtitle: "South, North, West, East & Central Delhi",
      points: [
        "IGI Airport (T1, T2, T3) & railway station pickups",
        "Wedding baraat convoys & banquet hall shuttles",
        "Outstation bus on rent from Delhi to hills & yatras",
        "17 to 61 seater AC & Non-AC coaches available"
      ]
    },
    {
      city: "Gurgaon (Gurugram)",
      subtitle: "Cyber City, Golf Course Rd, Sohna Rd & Manesar",
      points: [
        "Corporate offsites, conferences & employee events",
        "Weekend group tours & hotel guest transfers",
        "Punctual pickups across DLF phases & Udyog Vihar",
        "Business class 27, 33 & 53 seater pushback coaches"
      ]
    },
    {
      city: "Noida",
      subtitle: "Noida Sectors, Greater Noida & Noida Expressway",
      points: [
        "Bus on rent in Noida for weddings & family trips",
        "IT park corporate outings & team-building tours",
        "Direct departures to Agra, Mathura, Haridwar & Ayodhya",
        "Force Travellers (17–22S) and Semi-Volvo buses"
      ]
    },
    {
      city: "Faridabad",
      subtitle: "NIT, Sector 15/21, Surajkund & Ballabgarh",
      points: [
        "Bus on rent in Faridabad for baraat & group events",
        "Pilgrimage tours to Vrindavan, Mathura & Haridwar",
        "School, college & family vacation charters",
        "Verified vehicles with real photos & reg. numbers"
      ]
    }
  ];

  const fleetOptions = [
    {
      name: "Tempo Traveller on Rent",
      capacity: "17, 20 & 22 Seater",
      image: "/images/fleet/vehicles/traveller-17s-uk08pa-7771/photo-1.jpg",
      desc: "AC pushback Force Travellers ideal for family trips, airport drops, and hill station tours."
    },
    {
      name: "27 Seater Bus on Rent",
      capacity: "26, 27 & 29 Seater",
      image: "/images/fleet/vehicles/coach-27s-uk07pa4509/photo-2.jpg",
      desc: "Compact luxury tourist coaches for mid-size wedding groups, pilgrimages, and outstation travel."
    },
    {
      name: "33 Seater Business Class",
      capacity: "33 Seater AC Coach",
      image: "/images/fleet/vehicles/coach-33s-uk08-pa-8881/photo-1.jpg",
      desc: "Executive 2x2 pushback recliners with dual AC for corporate events and long highway tours."
    },
    {
      name: "Large Semi-Volvo Buses",
      capacity: "49, 51, 53 & 61 Seater",
      image: "/images/fleet/vehicles/coach-53s-as01-uc-3546/photo-2.jpg",
      desc: "High-capacity touring coaches with air suspension for large baraats, delegations, and yatras."
    }
  ];

  const popularRoutes = [
    "Haridwar & Rishikesh",
    "Ayodhya Dham",
    "Mathura & Vrindavan",
    "Agra (Taj Mahal)",
    "Jaipur & Rajasthan",
    "Mussoorie",
    "Nainital",
    "Manali & Himachal",
    "Varanasi & Prayagraj"
  ];

  const faqs = [
    {
      q: "Can I book a bus on rent with pickup anywhere in Delhi, Gurgaon, Noida or Faridabad?",
      a: "Yes. We arrange door-to-door group pickups across Delhi, Gurgaon (Gurugram), Noida, Greater Noida, and Faridabad, including IGI Airport, railway stations, offices, hotels, and wedding venues."
    },
    {
      q: "Which bus sizes are available in Delhi NCR?",
      a: "You can hire 17, 20 & 22 seater Tempo Travellers, 26, 27 & 29 seater luxury buses, 33 seater business class AC coaches, and 49, 51, 53 & 61 seater Semi-Volvo and deluxe buses."
    },
    {
      q: "Are the photos real and do I get the same vehicle?",
      a: "Yes. Our Fleet page shows actual exterior and interior photographs with registration numbers. The vehicle confirmed during booking is the one allotted for your journey."
    },
    {
      q: "How quickly can I get a price quote?",
      a: "Call +91 75005 91700 or send your pickup city, destination, date, and passenger count on WhatsApp. Our team shares availability and a clear quote before booking."
    }
  ];

  return (
    <div className="pt-20 sm:pt-24 bg-white text-gray-900">
      {/* Hero Banner with Inline Quick Quote Form */}
      <section className="bg-gray-950 text-white py-12 sm:py-16 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#FF7900]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#FF7900] text-xs font-bold uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5" />
                <span>Delhi • Gurgaon • Noida • Faridabad</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight leading-tight">
                Bus on Rent in <span className="text-[#FF7900]">Delhi NCR</span>
              </h1>

              <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-2xl">
                Hire AC &amp; Non-AC tourist buses, 26–29 seater mini buses on rent, 33 seater luxury coaches, and 49–61 seater Semi-Volvo buses in Delhi, Gurgaon, Noida, and Faridabad for weddings, corporate offsites, family tours, and outstation trips.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-gray-200 pt-1">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FF7900] shrink-0" />
                  <span>28 verified vehicles with real photos</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FF7900] shrink-0" />
                  <span>17 to 61 seater AC &amp; Non-AC options</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FF7900] shrink-0" />
                  <span>All-India Tourist Permits</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FF7900] shrink-0" />
                  <span>Fast quote via call or WhatsApp</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`tel:+${ATS_PHONE}`}
                  className="btn-orange-gradient px-6 py-3 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider inline-flex items-center gap-2 shadow-lg"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {ATS_DISPLAY_PHONE}</span>
                </a>
                <a
                  href={getWhatsAppUrl("Hello Arya Tourist Service, I need a bus on rent in Delhi NCR. Please share availability and quote.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white text-xs sm:text-sm font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors shadow-lg"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-white" />
                  <span>WhatsApp Quote</span>
                </a>
              </div>
            </div>

            {/* Right Quick Enquiry Form */}
            <div className="lg:col-span-5">
              <div className="bg-white text-gray-900 rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-2xl border border-gray-100">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#FF7900] block mb-0.5">
                  FAST DELHI NCR QUOTE
                </span>
                <h2 className="text-xl font-display font-extrabold text-gray-900 mb-1">
                  Get Bus on Rent Rates
                </h2>
                <p className="text-xs text-gray-500 mb-4">
                  Enter your trip details to receive an instant quote on WhatsApp.
                </p>

                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="relative">
                      <User className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        required
                        placeholder="Full Name *"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#FF7900]"
                      />
                    </div>
                    <div className="relative">
                      <Phone className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="tel"
                        required
                        placeholder="Mobile Number *"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#FF7900]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="relative">
                      <MapPin className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full pl-8 pr-7 py-2.5 rounded-xl border border-gray-200 text-xs bg-white focus:outline-none focus:border-[#FF7900] appearance-none"
                      >
                        <option value="Delhi">Pickup: Delhi</option>
                        <option value="Gurgaon (Gurugram)">Pickup: Gurgaon (Gurugram)</option>
                        <option value="Noida">Pickup: Noida / Greater Noida</option>
                        <option value="Faridabad">Pickup: Faridabad</option>
                        <option value="Other Delhi NCR">Other Delhi NCR Area</option>
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    <div className="relative">
                      <Navigation className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        placeholder="Destination (e.g. Haridwar)"
                        value={formData.destination}
                        onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                        className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#FF7900]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="relative">
                      <Calendar className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="date"
                        value={formData.journeyDate}
                        onChange={(e) => setFormData({ ...formData, journeyDate: e.target.value })}
                        className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#FF7900]"
                      />
                    </div>
                    <div className="relative">
                      <Users className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        placeholder="Passengers (e.g. 27)"
                        value={formData.passengers}
                        onChange={(e) => setFormData({ ...formData, passengers: e.target.value })}
                        className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#FF7900]"
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <Bus className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      value={formData.vehicleCategory}
                      onChange={(e) => setFormData({ ...formData, vehicleCategory: e.target.value })}
                      className="w-full pl-8 pr-7 py-2.5 rounded-xl border border-gray-200 text-xs bg-white focus:outline-none focus:border-[#FF7900] appearance-none"
                    >
                      <option value="Luxury Traveller (17, 20 & 22 Seater)">Luxury Traveller (17, 20 &amp; 22 Seater)</option>
                      <option value="27 Seater Luxury Bus">27 Seater Luxury Bus (26–29 Seater)</option>
                      <option value="33 Seater Business Class Coach">33 Seater Business Class Coach</option>
                      <option value="Large Semi-Volvo Bus (49–61 Seater)">Large Semi-Volvo Bus (49–61 Seater)</option>
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-orange-gradient py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-white" />
                    <span>Send Enquiry on WhatsApp</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>

                  <p className="text-[10.5px] text-gray-500 text-center">
                    See our{' '}
                    <Link to="/privacy-policy" className="text-[#FF7900] hover:underline font-medium">
                      Privacy Policy
                    </Link>
                    . Direct helpline:{' '}
                    <a href={`tel:+${ATS_PHONE}`} className="font-semibold text-gray-800 hover:text-[#FF7900]">
                      {ATS_DISPLAY_PHONE}
                    </a>
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 City Coverage Section */}
      <section className="py-14 sm:py-18 bg-gray-50/70 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#FF7900] block mb-1">
              SERVICE AREAS
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-gray-900">
              Bus on Rent Across Delhi, Gurgaon, Noida &amp; Faridabad
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              Dedicated group pickups for weddings, corporate travel, school/college trips, and outstation tours.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {serviceAreas.map((area) => (
              <div
                key={area.city}
                className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#FF7900] flex items-center justify-center mb-3">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-0.5">
                    Bus on Rent in {area.city}
                  </h3>
                  <p className="text-[11px] font-semibold text-[#FF7900] mb-3">
                    {area.subtitle}
                  </p>
                  <ul className="space-y-2 text-xs text-gray-600 mb-4">
                    {area.points.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={getWhatsAppUrl(`Hello Arya Tourist Service, I need a bus on rent in ${area.city}. Please share availability and rates.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#FF7900] hover:text-[#FF3D18] inline-flex items-center gap-1 pt-2 border-t border-gray-100"
                >
                  <span>Enquire for {area.city}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet Categories */}
      <section className="py-14 sm:py-18 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#FF7900] block mb-1">
                VERIFIED VEHICLES
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-gray-900">
                Choose Your Bus or Tempo Traveller
              </h2>
            </div>
            <Link
              to="/fleet"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF7900] hover:text-[#FF3D18]"
            >
              <span>View All 28 Vehicles</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {fleetOptions.map((item) => (
              <div
                key={item.name}
                className="bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="h-44 overflow-hidden bg-gray-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-base font-bold text-gray-900 mb-0.5">{item.name}</h3>
                    <div className="text-xs font-semibold text-[#FF7900] mb-2">{item.capacity}</div>
                    <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
                <div className="p-4 pt-0 flex gap-2">
                  <Link
                    to={item.name.includes('Tempo') ? '/tempo-traveller-on-rent-delhi-ncr' : '/fleet'}
                    className="flex-1 py-2 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 text-xs font-semibold text-gray-800 text-center"
                  >
                    {item.name.includes('Tempo') ? '17–22S Page' : 'View Fleet'}
                  </Link>
                  <a
                    href={getWhatsAppUrl(createVehicleEnquiryMessage(`${item.name} (${item.capacity}) - Delhi NCR`))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 rounded-xl btn-orange-gradient text-xs font-bold text-white flex items-center justify-center gap-1"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 fill-white" />
                    <span>Quote</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mini Bus on Rent (26-29 Seater) Section */}
      <section className="py-12 sm:py-16 bg-gray-50/70 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#FF7900] block">
                26, 27 &amp; 29 SEATER COACHES
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-gray-900">
                Mini Bus on Rent in Delhi NCR
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Need a compact coach that fits comfortably between a Tempo Traveller and a full 33–53 seater bus? Arya Tourist Service offers <strong>9 verified 26, 27 &amp; 29 seater mini buses on rent</strong> (AC &amp; Non-AC) across Delhi, Gurgaon, Noida, and Faridabad.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-gray-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>26 Seater AC (UK08 PA 2148)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>27 Seater AC &amp; Non-AC (4 Buses)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>29 Seater AC &amp; Non-AC (4 Buses)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Easy navigation for city &amp; hill routes</span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={getWhatsAppUrl('Hello Arya Tourist Service, I need a 26–29 seater mini bus on rent in Delhi NCR. Please share availability and rates.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-orange-gradient px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 fill-white" />
                  <span>Enquire Mini Bus</span>
                </a>
                <Link
                  to="/fleet"
                  className="px-5 py-2.5 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-gray-900 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5"
                >
                  <span>View All 9 Mini Buses</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-200 bg-gray-100 h-44 sm:h-52">
                <img
                  src="/images/fleet/vehicles/coach-27s-uk07pa4509/photo-2.jpg"
                  alt="27 Seater AC Mini Bus on Rent (UK07PA4509)"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-200 bg-gray-100 h-44 sm:h-52">
                <img
                  src="/images/fleet/vehicles/coach-29s-uk08-pa-0404/photo-2.jpg"
                  alt="29 Seater AC Mini Bus on Rent (UK08 PA 0404)"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Link to Dedicated Tempo Traveller Page */}
          <div className="mt-8 p-5 rounded-2xl bg-white border border-orange-200/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <div className="text-sm font-bold text-gray-900">Smaller group (17, 20 or 22 passengers)?</div>
              <p className="text-xs text-gray-600 mt-0.5">
                Explore our dedicated Tempo Traveller on Rent in Delhi NCR page with 6 verified AC &amp; Non-AC Force Travellers.
              </p>
            </div>
            <Link
              to="/tempo-traveller-on-rent-delhi-ncr"
              className="btn-orange-gradient px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 shrink-0"
            >
              <span>Tempo Traveller on Rent</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Routes from Delhi NCR */}
      <section className="py-12 sm:py-14 bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#FF7900] block mb-1">
            OUTSTATION TRIPS
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-gray-900 mb-3">
            Popular Routes from Delhi NCR
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mb-6">
            One-way drops, round trips, and multi-day tourist bus packages from Delhi, Gurgaon, Noida, and Faridabad.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {popularRoutes.map((route) => (
              <span
                key={route}
                className="px-4 py-2 rounded-full bg-white border border-gray-200 text-xs font-semibold text-gray-800 shadow-sm"
              >
                {route}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Delhi NCR FAQs */}
      <section className="py-14 sm:py-16 bg-gray-50/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-gray-900 text-center mb-8">
            Delhi NCR Bus Rental FAQs
          </h2>
          <div className="space-y-3">
            {faqs.map((item, idx) => (
              <details
                key={idx}
                className="group rounded-2xl bg-gray-50 border border-gray-200/80 open:bg-white open:border-orange-200 open:shadow-sm transition-all"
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

          <div className="mt-10 p-6 rounded-2xl bg-gray-950 text-white text-center space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF7900] uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>Ready to Book in Delhi NCR?</span>
            </div>
            <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto">
              Speak directly with Arya Tourist Service for bus on rent rates in Delhi, Gurgaon, Noida, or Faridabad.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <a
                href={`tel:+${ATS_PHONE}`}
                className="btn-orange-gradient px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call {ATS_DISPLAY_PHONE}</span>
              </a>
              <a
                href={getWhatsAppUrl("Hello Arya Tourist Service, I would like to book a bus on rent in Delhi NCR.")}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 fill-white" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
