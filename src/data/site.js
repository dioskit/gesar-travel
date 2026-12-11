export const contact = {
  email: 'office@gesar-travel.com',
  // WhatsApp number in international format, digits only (e.g. '919876543210' for +91 98765 43210).
  whatsapp: '919797047696',
};

/** Link that opens a WhatsApp chat with the office, with `text` pre-filled. */
export function whatsappLink(text = 'Hello Gesar Travel! I’d like to ask about a trip to the Himalayas.') {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

// Main navigation. Items with `children` open a mega-menu panel
// (image + one-line description per entry).
export const nav = [
  {
    label: 'Destinations',
    href: '/destinations/',
    children: [
      { label: 'Ladakh', href: '/destinations/ladakh/', image: '/images/site/ladakh-card.jpg', text: 'Our home – high passes, monasteries, snow leopards' },
      { label: 'Sikkim & Darjeeling', href: '/destinations/sikkim-darjeeling/', image: '/images/site/sikkim-tea-garden.jpg', text: 'Tea gardens below Kangchenjunga' },
      { label: 'Bhutan', href: '/destinations/bhutan/', image: '/images/site/film-dzong.jpg', text: 'Dzongs, festivals and forest valleys' },
      { label: 'North India', href: '/destinations/north-india/', image: '/images/site/northindia-ghats.jpg', text: 'Delhi, Rajasthan and the Ganges' },
    ],
  },
  {
    label: 'Trip styles',
    href: '/tours/',
    children: [
      { label: 'Individual tours', href: '/individual-tours/', image: '/images/site/individual-hero.jpg', text: 'Your trip, your dates – our flagship', badge: 'Flagship' },
      { label: 'Adventure', href: '/tours/#adventure', image: '/images/site/film-trekker.jpg', text: 'Trekking, climbing and cycling' },
      { label: 'Wildlife', href: '/tours/#wildlife', image: '/images/site/wildlife-snowleopard.jpg', text: 'Snow leopards, birds and flowers' },
      { label: 'Culture', href: '/tours/#culture', image: '/images/site/film-festival-perak.jpg', text: 'Festivals, monasteries and village life' },
      { label: 'Boutique retreats', href: '/tours/#boutique', image: '/images/site/ladakh-boutique.jpg', text: 'Slow travel in beautiful places' },
      { label: 'Group tours', href: '/group-tours/', image: '/images/site/group-hero.jpg', text: 'Small groups on fixed dates' },
    ],
  },
  { label: 'Wildlife', href: '/wildlife/' },
  { label: 'Our story', href: '/team/' },
];

// Slim top bar – quiet links next to the contact details.
export const utilityLinks = [
  { label: 'Reviews', href: '/#reviews' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/contact/' },
];

// Footer "Explore" column.
export const footerLinks = [
  { label: 'Destinations', href: '/destinations/' },
  { label: 'All tours', href: '/tours/' },
  { label: 'Individual tours', href: '/individual-tours/' },
  { label: 'Wildlife', href: '/wildlife/' },
  { label: 'Our story', href: '/team/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/contact/' },
];
