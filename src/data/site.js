export const contact = {
  email: 'office@gesar-travel.com',
  // WhatsApp number in international format, digits only (e.g. '919876543210' for +91 98765 43210).
  whatsapp: '919797047696',
};

/** Link that opens a WhatsApp chat with the office, with `text` pre-filled. */
export function whatsappLink(text = 'Hello Gesar Travel! I’d like to ask about a trip to the Himalayas.') {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const nav = [
  {
    label: 'Destinations',
    href: '/destinations/',
    children: [
      { label: 'Ladakh', href: '/destinations/ladakh/' },
      { label: 'Bhutan', href: '/destinations/bhutan/' },
      { label: 'Sikkim & Darjeeling', href: '/destinations/sikkim-darjeeling/' },
      { label: 'North India', href: '/destinations/north-india/' },
    ],
  },
  {
    label: 'Tours',
    href: '/tours/',
    children: [
      { label: 'Individual tours ★', href: '/individual-tours/' },
      { label: 'Adventure', href: '/tours/#adventure' },
      { label: 'Wildlife', href: '/tours/#wildlife' },
      { label: 'Culture', href: '/tours/#culture' },
      { label: 'Boutique retreats', href: '/tours/#boutique' },
      { label: 'Filming & locations', href: '/tours/#filming' },
      { label: 'Group tours', href: '/group-tours/' },
    ],
  },
  { label: 'Wildlife', href: '/wildlife/' },
  { label: 'Team', href: '/team/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/contact/' },
];
