// Photos in /images/site/ are the client's own; /images/temp/ ones are still crops from the old website.
// `building: true` shows a "this page is being built" notice.
export const destinations = [
  {
    slug: 'ladakh',
    name: 'Ladakh',
    tagline: 'Our home. High desert, living Buddhism and some of the finest trekking in the Himalayas.',
    image: '/images/site/ladakh-card.jpg',
    badge: 'Our home',
    height: 'Leh · 3,500 m',
  },
  {
    slug: 'bhutan',
    name: 'Bhutan',
    tagline: 'The last Himalayan kingdom – dzongs, forests and festivals in a country that measures happiness.',
    image: '/images/site/film-dzong.jpg',
    height: 'Thimphu · 2,330 m',
    building: true,
    intro: [
      'Bhutan is a small Buddhist kingdom in the eastern Himalayas, between India and Tibet. Forests still cover most of the country, fortress monasteries (dzongs) dominate the valleys and the tsechu festivals bring whole villages together.',
      'Travel to Bhutan is regulated: visitors need a visa arranged in advance and pay a daily Sustainable Development Fee. We take care of the paperwork and plan the journey with our trusted local partners.',
    ],
  },
  {
    slug: 'sikkim-darjeeling',
    name: 'Sikkim & Darjeeling',
    tagline: 'Kangchenjunga views, tea gardens and Buddhist monasteries in the green eastern Himalayas.',
    image: '/images/site/sikkim-tea-garden.jpg',
    height: 'Gangtok · 1,650 m',
    intro: [
      'Sikkim and Darjeeling lie in the eastern Himalayas, beneath Kangchenjunga – at 8,586 m the third-highest mountain on earth. Monsoon rains make this a green world of rhododendron forests, tea gardens and cardamom fields, in sharp contrast to dry Ladakh.',
      'Sikkim requires an Inner Line Permit for foreign visitors, and some areas need additional protected-area permits. We arrange these for you.',
    ],
  },
  {
    slug: 'north-india',
    name: 'North India',
    tagline: 'Rajasthan’s forts and palaces, the Ganges at Varanasi, and the hill country of Himachal and Uttarakhand.',
    image: '/images/site/northindia-ghats.jpg',
    height: 'Delhi to Varanasi',
    building: true,
    intro: [
      'North India is the perfect complement to a Himalayan journey: the desert forts and palaces of Rajasthan, the ghats of Varanasi on the Ganges, the Taj Mahal in Agra, and the hill stations and temples of Himachal Pradesh and Uttarakhand.',
      'Many of our guests combine a trek in Ladakh with a few days in the plains – we plan the connections, trains and transfers.',
    ],
  },
];
