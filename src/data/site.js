// Company contact details.
export const CONTACT = {
  email: 'ha.international720@gmail.com',
  phone: '+91 96300 80720',
  phoneHref: '+919630080720',
  whatsapp: '919630080720', // country code + number, no + or spaces
  whatsappMessage: 'Hello H&A International, I am interested in your products. Please share more details.',
  address: '209 Sule Empire, Rau, Indore - 453331, Madhya Pradesh, India',
}

// Site navigation. "/#about" opens the home page at that section.
export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/#about', label: 'About Us' },
  { to: '/products', label: 'Products' },
  { to: '/#services', label: 'What We Do' },
  { to: '/#contact', label: 'Contact' },
]

export const SERVICES = [
  {
    title: 'Export',
    icon: 'ship',
    text: 'We export quality products to global markets, ensuring reliable service and timely delivery. Your search for a trusted export partner ends here.',
  },
  {
    title: 'Import Agent',
    note: '(For Foreign Clients)',
    icon: 'globe',
    text: 'Helping overseas businesses discover Indian market, connect with reliable suppliers, and explore business opportunities in India.',
  },
  {
    title: 'Sourcing Agent',
    icon: 'search',
    text: 'Helping clients source products from India according to their requirements and specifications.',
  },
]

export const VALUES = [
  { title: 'Quality First', icon: 'shield', text: 'Products sourced to meet your quality expectations.' },
  { title: 'Timely Delivery', icon: 'clock', text: 'Planned shipments that keep your supply on schedule.' },
  { title: 'Global Reach', icon: 'globe', text: 'Serving international buyers across markets.' },
  { title: 'Lasting Partnerships', icon: 'people', text: 'Professional standards and clear communication.' },
]
