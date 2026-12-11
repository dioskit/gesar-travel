// Tours by kind of travel (Dec 2026 brief). Trip texts from the client's journey list, lightly edited.
// A section with `placeholder` and no journeys shows a "coming soon" note.
// `tashi: true` marks trips Tashi leads personally.
export const tourGroups = [
  {
    "id": "adventure",
    "label": "Adventure",
    "title": "Adventure",
    "image": "/images/site/journey-trekking.jpg",
    "intro": "Trekking over high passes, first and serious 6,000 m summits, and the great Himalayan roads by bike.",
    "sections": [
      {
        "id": "trekking",
        "title": "Trekking",
        "journeys": [
          {
            "title": "The Great Zanskar Traverse: Lingshed to the Upper Tsarap Valley",
            "tags": [
              "Zanskar",
              "5,000 m passes"
            ],
            "text": "Journey across one of the last great Himalayan wildernesses. Follow ancient caravan trails over towering 5,000-metre passes, past isolated cliffside monasteries like Phugtal, and through remote Zanskari villages untouched by time."
          },
          {
            "title": "Nubra to the Indus Valley via Lasermo La",
            "tags": [
              "Nubra",
              "5,400 m pass"
            ],
            "text": "Experience Ladakh’s dramatic contrasts on foot. Begin among the silver sand dunes and double-humped camels of the Nubra Valley, then climb through alpine meadows and glaciated terrain over the 5,400-metre Lasermo La pass into Leh."
          },
          {
            "title": "Into the Markha Valley via Nomadic Kharnak & the Kang Yatse Summits",
            "tags": [
              "Markha",
              "Trek + 6,000 m peak"
            ],
            "text": "A remote, high-altitude journey combining nomadic culture, untamed passes and 6,000-metre mountaineering. Begin with a dramatic drive across two 5,000-metre passes into the isolated Kharnak Valley, the traditional summer pasture of the Kharnakpa nomads. From these sweeping high plains, trek over secluded passes into the heart of the Markha Valley and onto the high pastures of Nimaling – ideal acclimatisation before you set your sights on Kang Yatse II (6,250 m) or Kang Yatse I (6,400 m)."
          },
          {
            "title": "Changthang Nomads & High-Altitude Lakes: Tso Moriri to Pangong",
            "tags": [
              "Changthang",
              "Day hikes + overland"
            ],
            "text": "Venture onto the vast Tibetan Plateau, where semi-nomadic Changpa herders tend their pashmina goats. Combine rewarding day hikes with overland exploration across sapphire alpine lakes, ending beneath the pristine night skies of Hanle’s Dark Sky Reserve."
          },
          {
            "title": "Uncharted Trails: Treks Beyond the Crowds",
            "tags": [
              "Ladakh",
              "Off the grid"
            ],
            "text": "Leave the busy routes behind on remote, off-the-grid expeditions through untouched Ladakhi valleys and quiet, rarely crossed mountain passes."
          },
          {
            "title": "The Thunder Dragon: Trekking in Bhutan",
            "tags": [
              "Bhutan"
            ],
            "text": "Walk pristine forest trails and high mountain passes in the world’s only carbon-negative country, framed by cliffside monasteries and snow-capped peaks."
          },
          {
            "title": "Shadow of Kanchenjunga: Trekking in Sikkim",
            "tags": [
              "Sikkim"
            ],
            "text": "Trek through vibrant rhododendron forests and alpine meadows with sweeping views of the world’s third-highest mountain."
          }
        ]
      },
      {
        "id": "climbing",
        "title": "Climbing",
        "intro": "Three levels, from a first non-technical 6,000 m peak to steep snow and ice – all led by HMI-certified local climbing guides.",
        "levels": [
          {
            "title": "Intro: non-technical 6,000 m peaks",
            "journeys": [
              {
                "title": "First Summits: Non-Technical 6,000 m Peaks for Beginners & Young Explorers",
                "tags": [
                  "Beginners",
                  "Families & youth"
                ],
                "text": "Introduce newcomers and younger adventurers to high-altitude mountaineering with safe, well-paced climbs designed to build confidence and mountain skills."
              },
              {
                "title": "Kang Yatse II (6,250 m): Classic Himalayan Summit",
                "tags": [
                  "Markha",
                  "Non-technical"
                ],
                "text": "An attainable yet rewarding first 6,000-metre peak in the Markha Valley. With a gradual acclimatisation trek built in, this non-technical expedition offers summit panoramas stretching across the Zanskar and Karakoram ranges."
              },
              {
                "title": "Dzo Jongo (6,240 m) & Markha Valley Traverse",
                "tags": [
                  "Markha",
                  "Non-technical"
                ],
                "text": "Pair a scenic trek through Ladakh’s classic valleys with an exhilarating summit push on Dzo Jongo, supported by experienced local climbing guides, high-camp crews and thorough safety procedures."
              },
              {
                "title": "Mentok Kangri (6,250 m) & the Nomadic Highlands",
                "tags": [
                  "Rupshu",
                  "Non-technical"
                ],
                "text": "Stand high above the turquoise waters of Tso Moriri. This remote expedition blends encounters with Changpa nomads on the Changthang plateau with a memorable, non-technical high-altitude ascent in the Rupshu Himalayas."
              }
            ]
          },
          {
            "title": "Intermediate",
            "journeys": [
              {
                "title": "Alpine Expeditions: Technical & Non-Technical Peaks",
                "tags": [
                  "Ladakh",
                  "All levels"
                ],
                "text": "Push your limits on iconic Himalayan summits with tailored expeditions led by HMI-certified mountain veterans, from accessible trekking peaks to technical mountaineering challenges."
              }
            ]
          },
          {
            "title": "Advanced",
            "journeys": [
              {
                "title": "Kang Yatse I (6,400 m): Technical Himalayan Ascent",
                "tags": [
                  "Markha",
                  "Technical"
                ],
                "text": "The true main summit of the Kang Yatse massif, rising dramatically above the Markha Valley. For experienced mountaineers comfortable with crampons, ice axes and fixed ropes: steep snow and ice ridges, an exposed knife-edge summit traverse, and commanding views across the Zanskar, Ladakh and Karakoram ranges."
              }
            ]
          }
        ]
      },
      {
        "id": "cycling",
        "title": "Cycling",
        "image": "/images/site/journey-cycling.jpg",
        "placeholder": "Cycling trips to come.",
        "journeys": []
      }
    ]
  },
  {
    "id": "wildlife",
    "label": "Wildlife",
    "title": "Wildlife",
    "image": "/images/site/journey-wildlife.jpg",
    "intro": "Winter predators, high-altitude birds and India’s great national parks – with spotters who know every ridge.",
    "sections": [
      {
        "id": "mammals",
        "title": "Mammal trips",
        "journeys": [
          {
            "title": "Ladakh Snow Leopard & Himalayan Predator Expedition",
            "tags": [
              "Ladakh",
              "Winter"
            ],
            "tashi": true,
            "text": "Track the elusive “Ghost of the Mountains” in its winter stronghold of Hemis National Park and Ulley. Led personally by Tashi Wangail and veteran local spotters, this expedition offers exceptional opportunities to observe snow leopards, Himalayan wolves, lynx, Himalayan brown bears, ibex and blue sheep."
          },
          {
            "title": "Great Indian Wildlife Safaris: Tigers, Leopards & Sloth Bears",
            "tags": [
              "Central India",
              "Safari"
            ],
            "tashi": true,
            "text": "Extend your Himalayan journey into India’s premier national parks. Personally accompanied by Tashi, venture into the ancient sal forests of Central India – Bandhavgarh, Kanha and Satpura – on custom 4x4 safaris in search of Bengal tigers, leopards and sloth bears."
          },
          {
            "title": "Wild Northeast India: Kaziranga, Manas & Nameri",
            "tags": [
              "Assam",
              "Safari"
            ],
            "text": "Discover a lush biodiversity hotspot in the foothills of the Eastern Himalayas, teeming with the great one-horned rhinoceros, Asiatic elephants, Bengal tigers and rare forest birds."
          },
          {
            "title": "Snow Leopards, Tigers & Crocodiles – Overland by Train & 4x4",
            "tags": [
              "Ladakh to the tropics",
              "Overland"
            ],
            "text": "Experience India’s ultimate wildlife contrast on an epic overland journey linking the frozen high-altitude peaks of Ladakh with tropical jungles and river habitats across the subcontinent."
          }
        ]
      },
      {
        "id": "birding",
        "title": "Birding trips",
        "journeys": [
          {
            "title": "High-Altitude Birding & Endemic Wildlife of Ladakh",
            "tags": [
              "Ladakh",
              "Birding"
            ],
            "text": "Explore diverse wetlands, river valleys and rugged cliffs – from the Indus River to Tso Kar and Tso Moriri – to spot prized Himalayan endemics and migratory species, including the black-necked crane, Tibetan sandgrouse, ibisbill, Tibetan snowcock, lammergeier and golden eagle."
          }
        ]
      },
      {
        "id": "flora",
        "title": "Flora",
        "placeholder": "Flora trips to come – alpine flowers, medicinal plants and rhododendron forests.",
        "journeys": []
      }
    ]
  },
  {
    "id": "culture",
    "label": "Culture",
    "title": "Culture",
    "image": "/images/site/journey-culture.jpg",
    "intro": "Monasteries and masked dances, village paths and family kitchens – and India’s royal heritage beyond the mountains.",
    "sections": [
      {
        "id": "culture-hikes",
        "title": "Explore Ladakh’s culture with hikes",
        "journeys": [
          {
            "title": "Comfort & Culture: Scenic Day Hikes with Handpicked Stays",
            "tags": [
              "Ladakh",
              "Easy pace"
            ],
            "text": "Discover the quiet beauty of Ladakh at an unhurried pace. Spend your days wandering ancient footpaths through apricot orchards and whitewashed villages, returning each evening to warm hospitality and carefully chosen, comfortable accommodation."
          },
          {
            "title": "Local Immersion: Village Homestays & Day Hikes",
            "tags": [
              "Ladakh",
              "Homestays"
            ],
            "text": "Experience the heart of the Himalayas through genuine human connection. Walk traditional shepherd trails between remote valleys, share butter tea and home-cooked meals around the family hearth, and stay as an honoured guest in welcoming Ladakhi homes."
          }
        ]
      },
      {
        "id": "festivals",
        "title": "Explore Ladakh with festivals",
        "journeys": [
          {
            "title": "Cultural Ladakh: Monasteries, Festivals & High Passes",
            "tags": [
              "Ladakh",
              "Festivals"
            ],
            "text": "Step into a living tapestry of Tibetan Buddhist heritage. Cross sweeping high passes to ancient cliffside gompas, witness the sacred pageantry of masked monastic festivals, and feel the timeless spiritual rhythm of the Himalayas."
          }
        ]
      },
      {
        "id": "heritage",
        "title": "Beyond the mountains",
        "journeys": [
          {
            "title": "Heritage India: Agra, Rajasthan & Madhya Pradesh",
            "tags": [
              "North & Central India"
            ],
            "text": "Trace the grand sweep of India’s royal history. Explore soaring desert citadels, intricately carved palaces, riverside cenotaphs and the enduring marble splendour of the Taj Mahal on a curated overland journey through Northern and Central India."
          }
        ]
      }
    ]
  },
  {
    "id": "boutique",
    "label": "Boutique",
    "title": "Boutique retreats & guided experiences",
    "image": "/images/site/journey-boutique.jpg",
    "intro": "Personalised from the first day to the last: private guides, handpicked heritage stays and an unhurried pace.",
    "sections": [
      {
        "id": "boutique-trips",
        "title": "Personalised journeys",
        "journeys": [
          {
            "title": "Boutique Retreats & Guided Trails",
            "tags": [
              "Ladakh",
              "Comfort"
            ],
            "text": "An effortless union of wilderness and refined comfort. Pair private, expert-led day treks through dramatic Himalayan landscapes with stays in intimate, characterful heritage properties and boutique retreats."
          }
        ]
      }
    ]
  },
  {
    "id": "filming",
    "label": "Filming",
    "title": "Filming & location logistics",
    "image": "/images/site/journey-filming.jpg",
    "intro": "On-ground production support for filmmakers, broadcasters and photographers.",
    "sections": [
      {
        "id": "filming-support",
        "title": "What we do",
        "journeys": [
          {
            "title": "Documentary Filming & Location Logistics",
            "tags": [
              "For film crews"
            ],
            "text": "End-to-end on-ground production support for international filmmakers, broadcasters and photographers. Backed by decades of regional expertise, we provide location scouting, restricted-area permits, high-altitude camp logistics and trusted local fixers."
          }
        ]
      }
    ]
  }
];

// Past film and photo productions we supported (shown on the Filming section).
export const filmingWorks = [
  { title: 'Tau Seru', kind: 'Short film', note: 'Screened at the Cannes Film Festival.' },
];
