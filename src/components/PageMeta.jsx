import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://aryabusservice.com';

const ROUTE_META = {
  '/': {
    title: 'Bus & Tempo Traveller on Rent | Arya Tourist Service',
    description:
      'Bus on rent in Delhi, Gurgaon, Noida & Faridabad. Hire AC/Non-AC 17–22 seater Force Travellers, 27 & 33 seater pushback coaches, and 49–61 seater Semi-Volvo buses.'
  },
  '/bus-on-rent-delhi-ncr': {
    title: 'Bus & Mini Bus on Rent in Delhi NCR (Delhi, Gurgaon, Noida, Faridabad) | Arya Tourist Service',
    description:
      'Hire tourist bus & 26–29 seater mini bus on rent in Delhi, Gurgaon (Gurugram), Noida, and Faridabad. AC & Non-AC coaches (26–61 seater) for weddings, corporate events & outstation tours.'
  },
  '/tempo-traveller-on-rent-delhi-ncr': {
    title: 'Tempo Traveller on Rent in Delhi NCR (17, 20 & 22 Seater) | Arya Tourist Service',
    description:
      'Book 17, 20 & 22 seater AC & Non-AC Force Tempo Traveller on rent in Delhi, Gurgaon, Noida & Faridabad. 6 verified vehicles with real photos for family tours, airport drops & weddings.'
  },
  '/fleet': {
    title: 'Bus on Rent Fleet (17–61 Seater AC/Non-AC) | Arya Tourist Service',
    description:
      'Browse 28 verified buses on rent with real photos & reg. numbers: 17–22 seater Tempo Travellers, 26–29 & 33 seater AC coaches, and 49–61 seater Semi-Volvo buses for Delhi NCR & outstation.'
  },
  '/services': {
    title: 'Bus on Rent for Weddings, Corporate & Tours | Arya Tourist Service',
    description:
      'Tourist bus on rent in Delhi, Gurgaon, Noida & Faridabad for weddings, baraat shuttles, corporate offsites, pilgrimage yatras, family tours, and airport transfers.'
  },
  '/tour-travel': {
    title: 'Tour Bus on Rent – Haridwar, Ayodhya, Rishikesh | Arya Tourist Service',
    description:
      'Book a tourist bus on rent from Delhi, Gurgaon, Noida & Faridabad for Haridwar, Rishikesh, Ayodhya, Mussoorie, Nainital, Agra, and North India group tours.'
  },
  '/about': {
    title: 'About Us – Verified Tourist Bus Operator | Arya Tourist Service',
    description:
      'Learn about Arya Tourist Service: sanitized luxury coaches, All-India Tourist Permits, courteous highway drivers, and transparent WhatsApp booking for group travel.'
  },
  '/gallery': {
    title: 'Real Bus & Interior Photo Gallery | Arya Tourist Service',
    description:
      'View genuine exterior and interior photographs of our luxury pushback coaches, Semi-Volvo buses, Force Travellers, and popular tour destinations.'
  },
  '/contact': {
    title: 'Contact & Bus on Rent Quote | Arya Tourist Service',
    description:
      'Call +91 75005 91700 or message on WhatsApp for bus on rent availability and rates in Delhi, Gurgaon, Noida, Faridabad, and outstation routes.'
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Arya Tourist Service',
    description:
      'Read how Arya Tourist Service handles enquiry details, WhatsApp messages, and Google Ads conversion measurement.'
  }
};

function setMetaTag(selector, attrName, attrValue, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function PageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const meta = ROUTE_META[normalizedPath] || ROUTE_META['/'];
    const canonicalUrl = `${SITE_URL}${normalizedPath === '/' ? '/' : normalizedPath}`;

    document.title = meta.title;
    setMetaTag('meta[name="title"]', 'name', 'title', meta.title);
    setMetaTag('meta[name="description"]', 'name', 'description', meta.description);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="twitter:title"]', 'property', 'twitter:title', meta.title);
    setMetaTag('meta[property="twitter:description"]', 'property', 'twitter:description', meta.description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [pathname]);

  return null;
}
