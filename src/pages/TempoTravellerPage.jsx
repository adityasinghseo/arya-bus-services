import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin, Phone, Users, Wind, ShieldCheck, CheckCircle2,
  ArrowRight, Calendar, User, Navigation, Send, ChevronDown, Camera
} from 'lucide-react';
import WhatsAppIcon from '../components/icons/WhatsAppIcon';
import { fleetCategories } from '../data/actualFleetData';
import { ATS_DISPLAY_PHONE, ATS_PHONE, getWhatsAppUrl } from '../utils/whatsapp';

export default function TempoTravellerPage({ onOpenLightbox }) {
  const [selectedSeats, setSelectedSeats] = useState('all');
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    city: 'Delhi',
    destination: '',
    journeyDate: '',
    seating: '17 Seater AC Tempo Traveller'
  });

  const travellerCategory = fleetCategories.find((c) => c.id === 'luxury-traveller');
  const allTravellers = travellerCategory ? travellerCategory.vehicles : [];
  const filteredTravellers =
    selectedSeats === 'all'
      ? allTravellers
      : allTravellers.filter((v) => String(v.seatingNum) === selectedSeats);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim()) return;

    const msg =
      `*TEMPO TRAVELLER ON RENT ENQUIRY (DELHI NCR) - ARYA TOURIST SERVICE*\n\n` +
      `Full Name: ${formData.fullName.trim()}\n` +
      `Mobile Number: ${formData.phone.trim()}\n` +
      `Pickup City: ${formData.city}\n` +
      `Destination: ${formData.destination.trim() || 'Not specified'}\n` +
      `Journey Date: ${formData.journeyDate || 'Flexible'}\n` +
      `Preferred Traveller: ${formData.seating}\n\n` +
      `Please share availability and best rate.`;

    window.open(getWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  const seatOptions = [
    {
      seats: '17',
      title: '17 Seater Tempo Traveller',
      acNote: '2 AC Vehicles Available',
      bestFor: 'Small family holidays, IGI Airport transfers, executive trips, and narrow hill-station roads like Mussoorie & Nainital.',
      regs: 'UK08PA-7771 • UK08PA-7773'
    },
    {
      seats: '20',
      title: '20 Seater Tempo Traveller',
      acNote: 'AC & Non-AC Options Available',
      bestFor: 'Mid-size families, pilgrimage groups, wedding guest shuttles, and weekend getaways with luggage.',
      regs: 'UK07PA-2828 (AC) • UK08PA 7770 (Non-AC)'
    },
    {
      seats: '22',
      title: '22 Seater Tempo Traveller',
      acNote: '2 AC Vehicles Available',
      bestFor: 'Larger friend groups, corporate offsites from Gurgaon/Noida, and outstation tours without booking a full bus.',
      regs: 'UK07PA-9900 • UK08PA-7772'
    }
  ];

  const cityPickups = [
    {
      city: 'Delhi',
      hubs: 'IGI Airport (T1/T2/T3), New Delhi Railway Station, South Delhi, Rohini, Dwarka & East Delhi',
      useCase: 'Popular for family Char Dham / Haridwar yatras, airport group pickups, and wedding guest transfers.'
    },
    {
      city: 'Gurgaon (Gurugram)',
      hubs: 'Cyber City, DLF Phases 1–5, Golf Course Road, Sohna Road, Udyog Vihar & Manesar',
      useCase: 'Frequently booked for corporate team offsites to Rishikesh, Neemrana, Jaipur & Jim Corbett.'
    },
    {
      city: 'Noida',
      hubs: 'Sector 18, Sector 62, Sector 125–150, Noida Expressway & Greater Noida',
      useCase: 'Ideal for direct highway runs to Agra, Mathura, Vrindavan, Ayodhya, and family functions.'
    },
    {
      city: 'Faridabad',
      hubs: 'NIT Faridabad, Sector 15/21, Surajkund, Neharpar & Ballabgarh',
      useCase: 'Convenient for pilgrimage groups, wedding shuttles, and weekend trips with doorstep pickup.'
    }
  ];

  const popularRoutes = [
    'Delhi to Haridwar & Rishikesh',
    'Delhi NCR to Mussoorie',
    'Delhi NCR to Nainital',
    'Delhi NCR to Ayodhya Dham',
    'Delhi NCR to Agra & Taj Mahal',
    'Delhi NCR to Mathura & Vrindavan',
    'Delhi NCR to Jaipur',
    'Delhi NCR to Manali & Kasol',
    'Delhi NCR to Jim Corbett'
  ];

  const faqs = [
    {
      q: 'Which Tempo Traveller seating capacities do you offer in Delhi NCR?',
      a: 'Arya Tourist Service offers 17 seater, 20 seater, and 22 seater Force Tempo Travellers. We have 6 verified vehicles in our fleet — five with AC and one 20 seater Non-AC option.'
    },
    {
      q: 'Are 17, 20 & 22 seater Tempo Travellers available for pickup in Gurgaon, Noida and Faridabad?',
      a: 'Yes. We arrange doorstep pickup and drop across Delhi, Gurgaon (Gurugram), Noida, Greater Noida, and Faridabad, including IGI Airport, hotels, offices, and wedding venues.'
    },
    {
      q: 'Do you have Non-AC Tempo Travellers for budget group trips?',
      a: 'Yes. Alongside our AC pushback travellers, we have a 20 seater pushback Non-AC Force Traveller (UK08PA 7770) for budget-friendly group and pilgrimage trips.'
    },
    {
      q: 'What if we have more than 22 passengers?',
      a: 'For 23 to 29 passengers, check our 26–29 seater Mini Bus on Rent options, or explore our 33 seater business class and 49–61 seater Semi-Volvo coaches on the Bus on Rent in Delhi NCR page.'
    }
  ];

  const handleOpenPhoto = (vehicle) => {
    if (!onOpenLightbox) return;
    const photos = vehicle.gallery?.length ? vehicle.gallery : [vehicle.image];
    const items = photos.map((img, i) => ({
      image: img,
      title: `${vehicle.name} (${vehicle.regNo})`,
      subtitle: `Photo ${i + 1} of ${photos.length} • ${vehicle.capacity} • ${vehicle.ac}`
    }));
    onOpenLightbox(items[0], 0, items);
  };

  return (
    <div className="pt-20 sm:pt-24 bg-white text-gray-900">
      {/* Hero with Inline Quote Form */}
      <section className="bg-gray-950 text-white py-12 sm:py-16 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#FF7900]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#FF7900] text-xs font-bold uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5" />
                <span>Delhi • Gurgaon • Noida • Faridabad</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight leading-tight">
                Tempo Traveller on Rent in <span className="text-[#FF7900]">Delhi NCR</span>
              </h1>

              <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-2xl">
                Book verified <strong>17, 20 &amp; 22 seater Force Tempo Travellers</strong> (AC &amp; Non-AC) in Delhi, Gurgaon, Noida, and Faridabad for family holidays, hill station trips, weddings, corporate offsites, and IGI Airport group pickups.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-gray-200 pt-1">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FF7900] shrink-0" />
                  <span>17, 20 &amp; 22 Seater Options</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FF7900] shrink-0" />
                  <span>6 Verified Travellers (Real Photos)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FF7900] shrink-0" />
                  <span>Pushback AC &amp; Non-AC Choices</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FF7900] shrink-0" />
                  <span>Fast Quotes via Call or WhatsApp</span>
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
                  href={getWhatsAppUrl('Hello Arya Tourist Service, I need a Tempo Traveller (17/20/22 seater) on rent in Delhi NCR. Please share rates.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white text-xs sm:text-sm font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors shadow-lg"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-white" />
                  <span>WhatsApp Quote</span>
                </a>
              </div>
            </div>

            {/* Inline Quick Enquiry Form */}
            <div className="lg:col-span-5">
              <div className="bg-white text-gray-900 rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-2xl border border-gray-100">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#FF7900] block mb-0.5">
                  INSTANT TRAVELLER QUOTE
                </span>
                <h2 className="text-xl font-display font-extrabold text-gray-900 mb-1">
                  Check Tempo Traveller Rates
                </h2>
                <p className="text-xs text-gray-500 mb-4">
                  Get availability for 17, 20 or 22 seater travellers on WhatsApp.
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
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    <div className="relative">
                      <Navigation className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        placeholder="Destination (e.g. Rishikesh)"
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
                      <select
                        value={formData.seating}
                        onChange={(e) => setFormData({ ...formData, seating: e.target.value })}
                        className="w-full pl-8 pr-7 py-2.5 rounded-xl border border-gray-200 text-xs bg-white focus:outline-none focus:border-[#FF7900] appearance-none"
                      >
                        <option value="17 Seater AC Tempo Traveller">17 Seater AC Traveller</option>
                        <option value="20 Seater AC Tempo Traveller">20 Seater AC Traveller</option>
                        <option value="20 Seater Non-AC Tempo Traveller">20 Seater Non-AC Traveller</option>
                        <option value="22 Seater AC Tempo Traveller">22 Seater AC Traveller</option>
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-orange-gradient py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-white" />
                    <span>Get Quote on WhatsApp</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>

                  <p className="text-[10.5px] text-gray-500 text-center">
                    See our{' '}
                    <Link to="/privacy-policy" className="text-[#FF7900] hover:underline font-medium">
                      Privacy Policy
                    </Link>
                    . Call:{' '}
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

      {/* 17 / 20 / 22 Seater Overview */}
      <section className="py-12 sm:py-16 bg-gray-50/70 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-9">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#FF7900] block mb-1">
              SEATING OPTIONS
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-gray-900">
              17, 20 &amp; 22 Seater Tempo Travellers
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              Pick the exact capacity for your group — every vehicle features pushback seats and verified commercial permits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {seatOptions.map((opt) => (
              <div
                key={opt.seats}
                className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full bg-orange-50 text-[#FF7900] text-xs font-extrabold">
                      {opt.seats} Seater
                    </span>
                    <span className="text-[11px] font-semibold text-gray-500">{opt.acNote}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{opt.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-3">{opt.bestFor}</p>
                  <div className="text-[11px] font-mono text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
                    Reg: {opt.regs}
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSeats(opt.seats);
                      document.getElementById('traveller-fleet')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="flex-1 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-bold text-gray-900 transition-colors"
                  >
                    See Photos
                  </button>
                  <a
                    href={getWhatsAppUrl(`Hello Arya Tourist Service, I want to book a ${opt.title} in Delhi NCR. Please share rates.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 rounded-xl btn-orange-gradient text-xs font-bold text-white flex items-center justify-center gap-1"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 fill-white" />
                    <span>Enquire</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Actual 6 Tempo Travellers Grid */}
      <section id="traveller-fleet" className="py-14 sm:py-18 bg-white border-b border-gray-100 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#FF7900] block mb-1">
                REAL FLEET PHOTOS
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-gray-900">
                Our 6 Verified Force Travellers
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {['all', '17', '20', '22'].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSelectedSeats(s)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    selectedSeats === s
                      ? 'btn-orange-gradient text-white shadow-sm'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {s === 'all' ? `All (${allTravellers.length})` : `${s} Seater`}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTravellers.map((v) => (
              <div
                key={v.id}
                className="bg-white rounded-2xl border border-gray-200/90 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div
                    onClick={() => handleOpenPhoto(v)}
                    className="relative h-56 bg-gray-900 overflow-hidden cursor-pointer group"
                  >
                    <img
                      src={v.image}
                      alt={`${v.name} (${v.regNo})`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/95 text-[11px] font-bold font-mono text-gray-900 shadow-sm">
                      {v.regNo}
                    </div>
                    <div className="absolute top-3 right-3 px-2 py-1 rounded-md bg-black/75 text-[10px] font-bold text-white flex items-center gap-1">
                      <Camera className="w-3 h-3 text-[#FF7900]" />
                      <span>{v.photosCount} Photos</span>
                    </div>
                    <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-black/75 text-[10px] font-bold text-white flex items-center gap-1">
                      <Wind className="w-3 h-3 text-[#91BBD9]" />
                      <span>{v.ac}</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-bold text-gray-900 mb-1.5">{v.name}</h3>
                    <div className="flex flex-wrap gap-2 text-[11px] mb-2.5">
                      <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-700 font-semibold flex items-center gap-1">
                        <Users className="w-3 h-3 text-[#FF7900]" />
                        {v.capacity}
                      </span>
                      <span className={`px-2 py-0.5 rounded font-semibold ${v.ac === 'AC' ? 'bg-blue-50 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>
                        {v.ac}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed">{v.description}</p>
                  </div>
                </div>
                <div className="p-5 pt-0 flex gap-2">
                  <a
                    href={`tel:+${ATS_PHONE}`}
                    className="flex-1 py-2.5 px-3 rounded-xl border border-gray-300 hover:bg-gray-50 text-xs font-bold text-gray-900 flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#FF7900]" />
                    <span>Call</span>
                  </a>
                  <a
                    href={getWhatsAppUrl(`Hello Arya Tourist Service, I would like to book *${v.name}* (${v.regNo}) in Delhi NCR. Please share rates.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-3 rounded-xl btn-orange-gradient text-xs font-bold text-white flex items-center justify-center gap-1.5"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 fill-white" />
                    <span>Book</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Bigger Group Cross-Link */}
          <div className="mt-10 p-5 rounded-2xl bg-orange-50/70 border border-orange-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <div className="text-sm font-bold text-gray-900">Need a bigger vehicle for 26–61 passengers?</div>
              <p className="text-xs text-gray-600 mt-0.5">
                Check our 26–29 seater mini buses, 33 seater business class coaches, and 49–61 seater Semi-Volvo buses in Delhi NCR.
              </p>
            </div>
            <Link
              to="/bus-on-rent-delhi-ncr"
              className="btn-orange-gradient px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 shrink-0"
            >
              <span>Bus on Rent in Delhi NCR</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* City-Specific Pickup Areas */}
      <section className="py-14 sm:py-16 bg-gray-50/70 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#FF7900] block mb-1">
              DOORSTEP PICKUP
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-gray-900">
              Tempo Traveller Pickup Areas Across Delhi NCR
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {cityPickups.map((item) => (
              <div
                key={item.city}
                className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-base font-bold text-gray-900 mb-2">
                    Tempo Traveller in {item.city}
                  </h3>
                  <p className="text-xs text-[#FF7900] font-semibold mb-2">
                    {item.hubs}
                  </p>
                  <p className="text-xs text-gray-600 leading-relaxed">{item.useCase}</p>
                </div>
                <a
                  href={getWhatsAppUrl(`Hello Arya Tourist Service, I need a Tempo Traveller (17/20/22 seater) on rent in ${item.city}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 pt-3 border-t border-gray-100 text-xs font-bold text-[#FF7900] hover:text-[#FF3D18] inline-flex items-center gap-1"
                >
                  <span>Enquire for {item.city}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <h3 className="text-sm font-bold text-gray-900 mb-3">Popular Tempo Traveller Routes</h3>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {popularRoutes.map((route) => (
                <span
                  key={route}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-semibold text-gray-800"
                >
                  {route}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-gray-900 text-center mb-8">
            Tempo Traveller Rental FAQs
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
              <span>Book Your Tempo Traveller Today</span>
            </div>
            <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto">
              Call or WhatsApp Arya Tourist Service for 17, 20 &amp; 22 seater Tempo Traveller availability and rates in Delhi, Gurgaon, Noida, or Faridabad.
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
                href={getWhatsAppUrl('Hello Arya Tourist Service, I would like to book a Tempo Traveller in Delhi NCR.')}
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
