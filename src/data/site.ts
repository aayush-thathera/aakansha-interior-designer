/**
 * All client details live here. Leave a value empty ('') until it is confirmed:
 * the site then says so openly instead of showing an invented detail.
 */
export const site = {
  name: 'AAKANSHA',
  url: 'https://aakansha-interior-designer.vercel.app', // change here when a domain is bought
  googleVerification: 'wkfV0HVyeH841XXk7ihw6puoMg7bGy-mk6vMd1qGEBI', // Search Console ownership; keep it, or Google forgets who owns the site
  googleAnalytics: '', // measurement ID, e.g. 'G-ABC123'; public by design
  whatsapp: '918114494117', // digits only with country code; every enquiry goes here
  pinterest: '', // hidden while empty; full address
  location: 'Jaipur, Rajasthan',
  founder: {
    name: 'Aakansha',
    portrait: '', // e.g. '/images/portrait.webp'
    biography: '', // two or three sentences, supplied by Aakansha
  },
}

const greeting = 'Hello AAKANSHA, I would like to talk about a space.'
export const whatsappUrl = (text = greeting) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
export const nav = [
  { to: '/', label: 'Home' },
  { to: '/studio', label: 'Studio' },
  { to: '/projects', label: 'Projects' },
  { to: '/services', label: 'Services' },
  { to: '/journal', label: 'Journal' },
  { to: '/contact', label: 'Contact' },
]
