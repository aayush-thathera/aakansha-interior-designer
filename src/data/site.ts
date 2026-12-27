/**
 * All client details live here. Leave a value empty ('') until it is confirmed:
 * the site then says so openly instead of showing an invented detail.
 */
export const site = {
  name: 'AAKANKSHA',
  whatsapp: '918114494117', // digits only with country code; every enquiry goes here
  pinterest: '', // hidden while empty; full address
  location: '', // e.g. 'New Delhi, India'
  founder: {
    name: 'Aakanksha',
    portrait: '', // e.g. '/images/portrait.webp'
    biography: '', // two or three sentences, supplied by Aakanksha
  },
}

const greeting = 'Hello AAKANKSHA, I would like to talk about a space.'
export const whatsappUrl = (text = greeting) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
export const nav = [
  { to: '/', label: 'Home' },
  { to: '/studio', label: 'Studio' },
  { to: '/projects', label: 'Projects' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
]
