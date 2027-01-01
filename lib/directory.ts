/**
 * Verified local businesses seen posting in Wilmslow-area Facebook groups.
 * Facts checked on 24 December 2026. Omit any field that was not verified.
 * British English.
 */

import { getGroup, groupsCheckedOn, type FacebookGroup } from "@/lib/groups";

export const directoryCheckedOn = groupsCheckedOn;

export const directoryCheckedOnLabel = "24 December 2026";

export type CategorySlug =
  | "food-and-drink"
  | "trades-home-and-garden"
  | "cleaning-and-housekeeping"
  | "fitness-dance-wellbeing-and-classes"
  | "pets-and-animal-services"
  | "children-education-and-family"
  | "retail-gifts-and-personal-services"
  | "events-venues-and-entertainment"
  | "business-services-and-networking"
  | "health";

export type DirectoryCategory = {
  slug: CategorySlug;
  name: string;
  shortName: string;
  heading: string;
  title: string;
  description: string;
  intro: string[];
  faqs: { question: string; answer: string }[];
};

export type DirectoryBusiness = {
  slug: string;
  name: string;
  category: CategorySlug;
  summary: string;
  offer: string;
  area?: string;
  website?: string;
  websites?: string[];
  phone?: string;
  groups: string[];
  notes?: string[];
  schemaType?: string;
};

export const categories: DirectoryCategory[] = [
  {
    slug: "food-and-drink",
    name: "Food & Drink",
    shortName: "Food & Drink",
    heading: "Food & Drink in Wilmslow (SK9)",
    title: "Food & Drink in Wilmslow (SK9)",
    description:
      "Independent restaurants, takeaways and food businesses seen in Wilmslow and SK9 Facebook groups, including Indian Thali, Spice Garden, Turmeric Twist and Dos Hermanos.",
    intro: [
      "This page lists food and drink businesses that posted in public Wilmslow-area Facebook groups when the groups were checked on 24 December 2026. It is a starting list, not a ranking and not a review site.",
      "What's On Wilmslow only allows posts from businesses and events based in or close to SK9. Wilmslow Hub asks food businesses to show an FSA rating or hygiene certificate before a Wednesday business ad is approved. Always check the venue's own page before you book.",
    ],
    faqs: [
      {
        question: "Where can I find restaurants posting about Wilmslow and SK9?",
        answer:
          "What's On Wilmslow is the public group that limits posts to businesses and events based in or close to SK9. Wilmslow Hub allows business ads on Wednesdays only, and food businesses need an FSA rating or hygiene certificate.",
      },
      {
        question: "Are opening hours listed here?",
        answer:
          "Only when a public post stated them. Hours change, especially around Christmas, so check the business directly. This directory does not invent opening times.",
      },
      {
        question: "Does a listing mean What's Next SK9 recommends the business?",
        answer:
          "No. A listing means the business was seen posting in a local Facebook group on 24 December 2026. It is not a review, inspection or endorsement.",
      },
    ],
  },
  {
    slug: "trades-home-and-garden",
    name: "Trades, Home & Garden Services",
    shortName: "Trades & Home",
    heading: "Trades & Home Services in Wilmslow (SK9)",
    title: "Trades & Home Services in Wilmslow (SK9)",
    description:
      "Decorators, plumbers, landscapers, glaziers and other trades seen in Wilmslow Facebook groups, including The Decorative Touch, ACe Home Maintenance and CH Landscapes.",
    intro: [
      "People in SK9 often look for a decorator, plumber, landscaper or handyman in local Facebook groups. This page gathers the trades and home businesses that were posting when those public groups were checked on 24 December 2026.",
      "Wilmslow Hub allows business ads on Wednesdays only, submitted by 10pm, and asks the business to be local to Wilmslow and to state its location. A private group, WILMSLOW - ask for a tradesman, is also used locally; it was not joined for this scan.",
    ],
    faqs: [
      {
        question: "Which Facebook group is used to ask for a tradesman in Wilmslow?",
        answer:
          "A private group called WILMSLOW - ask for a tradesman had about 11,000 members when it was found in search on 24 December 2026. Public groups such as Wilmslow, Knutsford, Bramhall Professionals and Wilmslow Hub also carry trade posts.",
      },
      {
        question: "When can a trade advertise in Wilmslow Hub?",
        answer:
          "Wilmslow Hub allows business ads on Wednesdays only. Posts must be submitted by 10pm for approval, the business must be local to Wilmslow, and the post must state the location. Each business may post once a week.",
      },
      {
        question: "Are phone numbers listed for every trade?",
        answer:
          "No. A phone number appears only when it was visible in the public post that was checked. If none is shown, use the Facebook group link or the business's own channels.",
      },
    ],
  },
  {
    slug: "cleaning-and-housekeeping",
    name: "Cleaning & Housekeeping",
    shortName: "Cleaning",
    heading: "Cleaning & Housekeeping in Wilmslow (SK9)",
    title: "Cleaning & Housekeeping in Wilmslow (SK9)",
    description:
      "Cleaners, window cleaners and housekeeping firms seen in Wilmslow Facebook groups, including Cleaners With Pride, Pram cleaners and White Gloves Cleaning.",
    intro: [
      "Cleaning and housekeeping posts turn up across several Wilmslow business groups. This page lists the firms that were visible on 24 December 2026, with the groups they posted in.",
      "The best of Wilmslow Cheshire is run by Shop Local Wilmslow Cheshire and names housekeepers among the trades it covers. Check any cleaner directly before you book, including insurance and availability.",
    ],
    faqs: [
      {
        question: "Where do Wilmslow cleaners advertise on Facebook?",
        answer:
          "In this scan, cleaning firms posted in groups including Wilmslow, Knutsford, Bramhall Professionals, Wilmslow in Business, Discover the Best of Cheshire and The best of Wilmslow Cheshire.",
      },
      {
        question: "Is pram cleaning listed with household cleaning?",
        answer:
          "Yes. Pram cleaners posted about pram and car seat cleaning for new parents, so the listing sits with cleaning and housekeeping.",
      },
      {
        question: "Does this page include reviews?",
        answer:
          "No. It records what was posted publicly. It does not score or recommend a cleaner.",
      },
    ],
  },
  {
    slug: "fitness-dance-wellbeing-and-classes",
    name: "Fitness, Dance, Wellbeing & Classes",
    shortName: "Fitness & Classes",
    heading: "Fitness, Dance, Wellbeing & Classes in Wilmslow (SK9)",
    title: "Fitness, Dance, Wellbeing & Classes in Wilmslow (SK9)",
    description:
      "Dance, Pilates, singing and wellbeing classes seen in Wilmslow Facebook groups, including JazzElla Dance, Body Hub Core and Magic Voices.",
    intro: [
      "Class and wellbeing posts appear regularly in What's On Wilmslow, which only allows businesses and events based in or close to SK9. This page lists the fitness, dance and wellbeing names that were posting on 24 December 2026.",
      "Wilmslow Hub does not allow weight-loss or cosmetic surgery ads. Check the class organiser directly for dates, ages and booking.",
    ],
    faqs: [
      {
        question: "Where are Wilmslow dance and fitness classes advertised?",
        answer:
          "What's On Wilmslow carried recent posts from JazzElla Dance and Body Hub Core. Magic Voices posted in Wilmslow Hub about a singing group in Wilmslow.",
      },
      {
        question: "Are class times listed?",
        answer:
          "Only when a public post stated them. This directory does not invent timetables. Confirm dates with the organiser.",
      },
      {
        question: "Is Harmony Revival listed here?",
        answer:
          "No. Harmony Revival is a community choir, so it sits on the Local Groups page with other civic and community posters.",
      },
    ],
  },
  {
    slug: "pets-and-animal-services",
    name: "Pets & Animal Services",
    shortName: "Pets",
    heading: "Pets & Animal Services in Wilmslow (SK9)",
    title: "Pets & Animal Services in Wilmslow (SK9)",
    description:
      "Dog hotels, pet businesses and mantrailing seen in Wilmslow Facebook groups, including Cheshire Dog Hotel, HaleTails and Dog Trailing.",
    intro: [
      "Pet businesses around SK9 post in several local Facebook groups. This page lists the pet and animal services that were visible on 24 December 2026.",
      "Pawprints to Freedom posted a dog rescue appeal in Wilmslow Hub. That is a charity appeal, so it is listed with community posters on the Local Groups page rather than as a commercial business.",
    ],
    faqs: [
      {
        question: "Which pet businesses were posting in Wilmslow groups?",
        answer:
          "Cheshire Dog Hotel posted in more than one local business group. HaleTails and Carla North posted in Wilmslow in Business. Dog Trailing posted in What's On Wilmslow about mantrailing.",
      },
      {
        question: "Is dog rescue listed as a business?",
        answer:
          "No. Pawprints to Freedom is kept with community and charity posters on the Local Groups page.",
      },
      {
        question: "Are kennel addresses listed?",
        answer:
          "Only when a public post stated them. This directory does not invent addresses.",
      },
    ],
  },
  {
    slug: "children-education-and-family",
    name: "Children, Education & Family",
    shortName: "Children & Family",
    heading: "Children, Education & Family in Wilmslow (SK9)",
    title: "Children, Education & Family in Wilmslow (SK9)",
    description:
      "Children's shops, tutoring, stay-and-play and family activities seen in Wilmslow Facebook groups, including Kumon Wilmslow, Toddler Sense and Pitter Patter Kids.",
    intro: [
      "Families in SK9 use local Facebook groups to find classes, stay-and-play sessions and children's shops. This page lists the education and family businesses that were posting on 24 December 2026.",
      "What's Next SK9 is not a school or council site. Check the organiser's own page for ages, booking and safeguarding details.",
    ],
    faqs: [
      {
        question: "Where do Wilmslow children's activities get posted?",
        answer:
          "What's On Wilmslow carried posts from Kumon Wilmslow and Toddler Sense East Cheshire. Pitter Patter Kids and Wilmslow Kids Discos posted in The best of Wilmslow Cheshire.",
      },
      {
        question: "Is Knutsford Young Farmers listed here?",
        answer:
          "No. Knutsford Young Farmers is a community and youth poster, so it sits on the Local Groups page.",
      },
      {
        question: "Does a listing mean a club is suitable for my child?",
        answer:
          "No. Check the organiser directly. This page only records that the business was seen posting in a local group.",
      },
    ],
  },
  {
    slug: "retail-gifts-and-personal-services",
    name: "Retail, Gifts & Personal Services",
    shortName: "Retail & Personal",
    heading: "Retail, Gifts & Personal Services in Wilmslow (SK9)",
    title: "Retail, Gifts & Personal Services in Wilmslow (SK9)",
    description:
      "Shops, gifts, hairdressing and alterations seen in Wilmslow Facebook groups, including Harper & Co Hairdressing, Embers Gift Emporium and The Collection Room.",
    intro: [
      "Independent shops and personal services around Wilmslow and Alderley Edge post in local Facebook groups. This page lists the retail, gift and personal-service businesses that were visible on 24 December 2026.",
      "Shop Wilmslow and Alderley Edge is a public group for shops and products from the area. Wilmslow in Business is aimed at promoting Wilmslow business, primarily the High Street.",
    ],
    faqs: [
      {
        question: "Where can I find independent shops posting about Wilmslow?",
        answer:
          "Wilmslow in Business, Shop Wilmslow and Alderley Edge, and Discover the Best of Cheshire all carried retail or personal-service posts in this scan.",
      },
      {
        question: "Is Harper & Co Hairdressing listed with shops?",
        answer:
          "Yes. Hairdressing sits with retail, gifts and personal services. Harper & Co posted in Wilmslow, Knutsford, Bramhall Professionals and Wilmslow in Business.",
      },
      {
        question: "Are shop addresses listed?",
        answer:
          "Only when a public post stated them. This directory does not invent street addresses.",
      },
    ],
  },
  {
    slug: "events-venues-and-entertainment",
    name: "Events, Venues & Entertainment",
    shortName: "Events & Venues",
    heading: "Events, Venues & Entertainment in Wilmslow (SK9)",
    title: "Events, Venues & Entertainment in Wilmslow (SK9)",
    description:
      "Wedding venues, markets, discos and local entertainment seen in Wilmslow Facebook groups, including The Hidden Barn at 94, Wilmslow Artisan Market and Wilmslow Kids Discos.",
    intro: [
      "What's On Wilmslow is the public group for events based in or close to SK9. This page lists venues, markets and entertainment businesses that were posting on 24 December 2026.",
      "Community events such as Handforth Miniature Railway sit on the Local Groups page, because they are civic or community posters rather than commercial directory listings.",
    ],
    faqs: [
      {
        question: "Which Facebook group is for events in SK9?",
        answer:
          "What's On Wilmslow says only posts from businesses and events based in or close to SK9 are allowed. Its sidebar also listed dated networking events when the group was checked.",
      },
      {
        question: "Is Wilmslow Artisan Market listed here?",
        answer:
          "Yes. It posted about the last market of 2026 in What's On Wilmslow. Check the market's own channels for the next date.",
      },
      {
        question: "Are event times guaranteed?",
        answer:
          "No. Dates and times change. Use the listing as a pointer, then confirm with the organiser.",
      },
    ],
  },
  {
    slug: "business-services-and-networking",
    name: "Business Services & Networking",
    shortName: "Business",
    heading: "Business Services & Networking in Wilmslow (SK9)",
    title: "Business Services & Networking in Wilmslow (SK9)",
    description:
      "Networking groups, marketing and trade directories seen around Wilmslow, including Cheshire's Golden Triangle, BexMarketing and Trade Book UK.",
    intro: [
      "Local business groups are used for networking as well as trade ads. This page lists the business-service and networking names that were posting on 24 December 2026.",
      "Small business Handforth and Wilmslow Group describes itself as a group for business-to-business promotion. Cheshire's Golden Triangle posted a networking message in What's On Wilmslow.",
    ],
    faqs: [
      {
        question: "Where do Wilmslow businesses network on Facebook?",
        answer:
          "Cheshire's Golden Triangle posted in What's On Wilmslow. BexMarketing posted about women's networking events for 2027 in The best of Wilmslow Cheshire. Small business Handforth and Wilmslow Group is set up for business-to-business promotion.",
      },
      {
        question: "Is Trade Book UK a Wilmslow firm?",
        answer:
          "It posted in Discover the Best of Cheshire, recruiting tradespeople for tradebookuk.com. The scan did not give a street address, so none is listed.",
      },
      {
        question: "Does What's Next SK9 sell directory listings?",
        answer:
          "No. These pages record public posts. They are not paid placements.",
      },
    ],
  },
  {
    slug: "health",
    name: "Health",
    shortName: "Health",
    heading: "Health in Wilmslow (SK9)",
    title: "Health in Wilmslow (SK9)",
    description:
      "Health listings seen in Wilmslow Facebook groups, including Wilmslow Health Centre's public food-safety post.",
    intro: [
      "This page lists health organisations that posted in public Wilmslow Facebook groups on 24 December 2026. It is not medical advice.",
      "Wilmslow Health Centre posted a food-safety tip on washing raw turkey, and the same note was cross-posted in Wilmslow Hub. For urgent medical help, use NHS 111 or 999, not a Facebook group.",
    ],
    faqs: [
      {
        question: "Is Wilmslow Health Centre listed?",
        answer:
          "Yes. It posted in What's On Wilmslow, and the post was cross-posted in Wilmslow Hub. No phone number or street address was taken from that scan, so none is shown here.",
      },
      {
        question: "Does this page give medical advice?",
        answer:
          "No. It records a public post. For health advice, use the NHS or speak to a qualified professional.",
      },
      {
        question: "Are private clinics listed?",
        answer:
          "Only organisations that appeared in the 24 December 2026 scan of these groups. Wilmslow Hub does not allow cosmetic surgery ads.",
      },
    ],
  },
];

export const businesses: DirectoryBusiness[] = [
  {
    slug: "indian-thali",
    name: "Indian Thali",
    category: "food-and-drink",
    summary: "Posted about opening evenings from 17:00 and festive group bookings.",
    offer:
      "A food business that posted in What's On Wilmslow about being open evenings from 17:00 and taking festive group bookings.",
    area: "Prestbury / Macclesfield area",
    groups: ["whats-on-wilmslow"],
    notes: ["The 20 December post said the restaurant was open evenings from 17:00. Check current hours with the business."],
    schemaType: "Restaurant",
  },
  {
    slug: "spice-garden-thai-restaurant",
    name: "Spice Garden Thai Restaurant",
    category: "food-and-drink",
    summary: "Posted about gift vouchers.",
    offer: "A Thai restaurant that posted in What's On Wilmslow about gift vouchers.",
    groups: ["whats-on-wilmslow"],
    schemaType: "Restaurant",
  },
  {
    slug: "turmeric-twist",
    name: "Turmeric Twist",
    category: "food-and-drink",
    summary: "Posted Christmas opening hours.",
    offer:
      "A food business that posted Christmas opening hours in What's On Wilmslow. The scan recorded that hours were posted, not the hours themselves.",
    groups: ["whats-on-wilmslow"],
    schemaType: "FoodEstablishment",
  },
  {
    slug: "gochu-poynton",
    name: "Gochu Poynton",
    category: "food-and-drink",
    summary: "Posted a Christmas Eve note from Poynton.",
    offer: "A food business in Poynton that posted a Christmas Eve note in Wilmslow Hub.",
    area: "Poynton",
    groups: ["wilmslow-hub"],
    schemaType: "FoodEstablishment",
  },
  {
    slug: "dos-hermanos-tapas-and-bar",
    name: "Dos Hermanos Tapas & Bar",
    category: "food-and-drink",
    summary: "Posted about Boxing Day brunch.",
    offer: "A tapas bar that posted in Wilmslow Hub about Boxing Day brunch.",
    groups: ["wilmslow-hub"],
    schemaType: "Restaurant",
  },
  {
    slug: "oh-so-sweet",
    name: "Oh So Sweet",
    category: "food-and-drink",
    summary: "Grazing tables and event food, including Christmas at The Beaumonts and a New Year's Eve countdown.",
    offer:
      "A grazing-table and events food business. Posts mentioned Christmas at The Beaumonts, a New Year's Eve countdown, and two slots left, with booking by direct message.",
    groups: [
      "small-business-handforth-and-wilmslow",
      "the-best-of-wilmslow-cheshire",
      "wilmslow-independent-businesses",
    ],
    schemaType: "FoodEstablishment",
  },
  {
    slug: "the-decorative-touch",
    name: "The Decorative Touch",
    category: "trades-home-and-garden",
    summary: "Painting and upcycling, including Frenchic paint. 2027 diary open.",
    offer:
      "A painting and upcycling business. Posts mentioned Frenchic paint, a 2027 diary, and an earlier Farrow & Ball feature-wall post.",
    groups: [
      "discover-the-best-of-cheshire",
      "wilmslow-knutsford-bramhall-professionals",
      "wilmslow-in-business",
    ],
    schemaType: "HomeAndConstructionBusiness",
  },
  {
    slug: "dps-gardening-and-handyman-services",
    name: "DPS Gardening & Handyman Services",
    category: "trades-home-and-garden",
    summary: "Posted about a garden clearance job.",
    offer: "Gardening and handyman services. A recent post showed a garden clearance job.",
    groups: ["discover-the-best-of-cheshire"],
    schemaType: "HomeAndConstructionBusiness",
  },
  {
    slug: "ace-home-maintenance",
    name: "ACe Home Maintenance",
    category: "trades-home-and-garden",
    summary: "Posted about kitchen worktop fitting, including the last job of the year.",
    offer: "Home maintenance. Recent posts showed kitchen worktop work.",
    groups: [
      "discover-the-best-of-cheshire",
      "small-business-handforth-and-wilmslow",
      "the-best-of-wilmslow-cheshire",
    ],
    schemaType: "HomeAndConstructionBusiness",
  },
  {
    slug: "ranger-flooring-ltd",
    name: "RangerFlooringltd",
    category: "trades-home-and-garden",
    summary: "Posted about an Amtico flooring job.",
    offer: "A flooring business. A recent post showed an Amtico flooring job.",
    groups: ["discover-the-best-of-cheshire"],
    schemaType: "HomeAndConstructionBusiness",
  },
  {
    slug: "elite-specialist-construction",
    name: "Elite Specialist Construction LTD",
    category: "trades-home-and-garden",
    summary: "Posted about a driveway job. Named with Lewis Pass.",
    offer: "A construction business. A recent post showed a driveway in Lapley.",
    groups: ["discover-the-best-of-cheshire"],
    notes: ["The driveway post named Lapley. No Wilmslow street address was given in the scan."],
    schemaType: "HomeAndConstructionBusiness",
  },
  {
    slug: "secure-glazing-ltd",
    name: "Secure Glazing Ltd",
    category: "trades-home-and-garden",
    summary: "Posted about Christmas emergency glass repair.",
    offer: "A glazing business. A post shared in Wilmslow Hub mentioned Christmas emergency glass repair.",
    groups: ["wilmslow-hub"],
    schemaType: "HomeAndConstructionBusiness",
  },
  {
    slug: "warmflame-gas-ltd",
    name: "Warmflame Gas Ltd",
    category: "trades-home-and-garden",
    summary: "Posted that it serves Wilmslow residents, with a Christmas message.",
    offer:
      "A gas business. A post shared in Wilmslow Hub said it was serving Wilmslow residents and included a Christmas message and a WhatsApp link. The scan did not record the number.",
    area: "Serving Wilmslow residents",
    groups: ["wilmslow-hub"],
    schemaType: "HomeAndConstructionBusiness",
  },
  {
    slug: "ch-landscapes",
    name: "CH Landscapes",
    category: "trades-home-and-garden",
    summary: "Introduced a local landscaping company covering decking and driveways.",
    offer: "A local landscaping company. The Wilmslow Hub post mentioned decking and driveways.",
    groups: ["wilmslow-hub"],
    schemaType: "HomeAndConstructionBusiness",
  },
  {
    slug: "that-window-guy",
    name: "That Window Guy",
    category: "trades-home-and-garden",
    summary: "Posted an end-of-year wrap-up.",
    offer: "A window business that posted an end-of-year wrap-up in Wilmslow Hub.",
    groups: ["wilmslow-hub"],
    schemaType: "HomeAndConstructionBusiness",
  },
  {
    slug: "davey-doors",
    name: "Davey Doors",
    category: "trades-home-and-garden",
    summary: "Door supplier and fitter. The scanned post showed no extra text.",
    offer: "A door supplier and fitter. The scanned post showed no further text.",
    groups: ["wilmslow-knutsford-bramhall-professionals"],
    schemaType: "HomeAndConstructionBusiness",
  },
  {
    slug: "aspect-plumbing",
    name: "Aspect Plumbing",
    category: "trades-home-and-garden",
    summary: "Plumbing. The scanned post showed no extra text.",
    offer: "A plumbing business. The scanned post showed no further text.",
    groups: ["wilmslow-knutsford-bramhall-professionals"],
    schemaType: "HomeAndConstructionBusiness",
  },
  {
    slug: "colour-refurb-manchester",
    name: "Colour Refurb Manchester",
    category: "trades-home-and-garden",
    summary: "Refurbishment. The scanned post showed no extra text.",
    offer: "A refurbishment business. The scanned post showed no further text.",
    groups: ["wilmslow-in-business"],
    schemaType: "HomeAndConstructionBusiness",
  },
  {
    slug: "izzys-stumps-and-trees",
    name: "Izzy's Stumps and Trees",
    category: "trades-home-and-garden",
    summary: "Tree cutting. A public post showed the phone number 07749 124035.",
    offer: "Tree cutting. The Wilmslow in Business post included the phone number 07749 124035.",
    phone: "07749 124035",
    groups: ["wilmslow-in-business"],
    schemaType: "HomeAndConstructionBusiness",
  },
  {
    slug: "ld-waste-removals",
    name: "L&D Waste Removals",
    category: "trades-home-and-garden",
    summary: "Posted pre-Christmas availability. Named with Lewis Beckwith.",
    offer: "Waste removals. A 19 December post mentioned pre-Christmas availability.",
    groups: ["wilmslow-in-business"],
    schemaType: "HomeAndConstructionBusiness",
  },
  {
    slug: "clarkson-bespoke",
    name: "Clarkson Bespoke",
    category: "trades-home-and-garden",
    summary: "Posted about open-plan living design.",
    offer: "A design business. A 20 December post mentioned open-plan living design.",
    groups: ["advertise-your-business-wilmslow-cheshire"],
    schemaType: "HomeAndConstructionBusiness",
  },
  {
    slug: "webster-and-son-landscapes",
    name: "Webster & Son Landscapes Ltd",
    category: "trades-home-and-garden",
    summary: "Family-run for 45+ years, covering Stockport, Cheshire and Manchester.",
    offer:
      "A family-run landscaping firm. The post said it had been going for 45+ years and covered Stockport, Cheshire and Manchester.",
    area: "Stockport, Cheshire and Manchester",
    groups: ["the-best-of-wilmslow-cheshire"],
    schemaType: "HomeAndConstructionBusiness",
  },
  {
    slug: "great-results-pressure-washing",
    name: "Great Results Pressure Washing Services Ltd",
    category: "trades-home-and-garden",
    summary: "Posted an early Boxing Day sale on driveways and patios.",
    offer: "Pressure washing for driveways and patios. A 24 December post mentioned an early Boxing Day sale.",
    groups: ["wilmslow-knutsford-bramhall-professionals", "small-business-handforth-and-wilmslow"],
    schemaType: "HomeAndConstructionBusiness",
  },
  {
    slug: "pram-cleaners",
    name: "Pram cleaners",
    category: "cleaning-and-housekeeping",
    summary: "Pram and car seat cleaning for new parents.",
    offer: "Pram and car seat cleaning, posted with new parents and 2027 babies in mind.",
    groups: [
      "discover-the-best-of-cheshire",
      "wilmslow-knutsford-bramhall-professionals",
      "wilmslow-in-business",
    ],
  },
  {
    slug: "white-gloves-cleaning",
    name: "White Gloves Cleaning",
    category: "cleaning-and-housekeeping",
    summary: "Posted a Christmas message.",
    offer: "A cleaning business that posted a Christmas message.",
    groups: ["wilmslow-knutsford-bramhall-professionals"],
  },
  {
    slug: "rayners-window-cleaning",
    name: "Rayners Window Cleaning",
    category: "cleaning-and-housekeeping",
    summary: "Traditional window cleaning.",
    offer: "Traditional window cleaning.",
    groups: ["wilmslow-knutsford-bramhall-professionals"],
  },
  {
    slug: "cleaners-with-pride",
    name: "Cleaners With Pride",
    category: "cleaning-and-housekeeping",
    summary: "Posted that it was open 9am–8pm over Christmas. Named with Kevin Williams.",
    offer: "A cleaning business. A 24 December post said it was open 9am–8pm over Christmas.",
    groups: ["wilmslow-knutsford-bramhall-professionals", "wilmslow-in-business"],
    notes: ["The 9am–8pm hours were for Christmas, not a confirmed year-round timetable."],
  },
  {
    slug: "ptp-exterior-cleaning",
    name: "PTP Exterior Cleaning",
    category: "cleaning-and-housekeeping",
    summary: "Posted Christmas thanks. The scan named Stockport.",
    offer: "Exterior cleaning. A Christmas thanks post named Stockport.",
    area: "Stockport",
    groups: ["wilmslow-in-business"],
  },
  {
    slug: "elite-housekeeping",
    name: "Elite Housekeeping and Specialist Cleaning Group",
    category: "cleaning-and-housekeeping",
    summary: "Posted the question “What would you do with your time back?”",
    offer: "Housekeeping and specialist cleaning.",
    groups: ["the-best-of-wilmslow-cheshire"],
  },
  {
    slug: "jazzella-dance",
    name: "JazzElla Dance",
    category: "fitness-dance-wellbeing-and-classes",
    summary: "Posted two dance class videos.",
    offer: "Dance classes. Two video posts appeared in What's On Wilmslow on 21 December.",
    groups: ["whats-on-wilmslow"],
    schemaType: "SportsActivityLocation",
  },
  {
    slug: "pathway-to-peace",
    name: "Pathway to peace",
    category: "fitness-dance-wellbeing-and-classes",
    summary: "Posted good-morning and Christmas reflection notes.",
    offer: "A wellbeing poster. Recent notes were a good-morning message and a Christmas reflection.",
    groups: ["whats-on-wilmslow"],
  },
  {
    slug: "simon-goodfellow",
    name: "Simon Goodfellow Spiritual Medium & Clairvoyant",
    category: "fitness-dance-wellbeing-and-classes",
    summary: "Posted a 2027 event promotion.",
    offer: "Spiritual medium and clairvoyant events. A post promoted a 2027 event.",
    groups: ["whats-on-wilmslow"],
  },
  {
    slug: "body-hub-core",
    name: "Body Hub Core",
    category: "fitness-dance-wellbeing-and-classes",
    summary: "Posted a Reformer Pilates introduction at Body Hub, Wilmslow.",
    offer: "Reformer Pilates. An 18 December post introduced Reformer Pilates at Body Hub, Wilmslow.",
    area: "Wilmslow",
    groups: ["whats-on-wilmslow"],
    schemaType: "ExerciseGym",
  },
  {
    slug: "magic-voices",
    name: "Magic Voices",
    category: "fitness-dance-wellbeing-and-classes",
    summary: "A singing group in Wilmslow. Named with Mike Robinson-Bramhall.",
    offer: "A singing group in Wilmslow.",
    area: "Wilmslow",
    groups: ["wilmslow-hub"],
  },
  {
    slug: "dog-trailing",
    name: "Dog Trailing",
    category: "pets-and-animal-services",
    summary: "Mantrailing in Wilmslow, back in 2027.",
    offer: "Mantrailing in Wilmslow. The post said the activity would be back in 2027.",
    area: "Wilmslow",
    groups: ["whats-on-wilmslow"],
  },
  {
    slug: "cheshire-dog-hotel",
    name: "Cheshire Dog Hotel",
    category: "pets-and-animal-services",
    summary: "Posted a Christmas note about its dogs.",
    offer: "A dog hotel. A 22 December post was a Christmas note about its dogs.",
    groups: [
      "wilmslow-knutsford-bramhall-professionals",
      "wilmslow-in-business",
      "small-business-handforth-and-wilmslow",
    ],
  },
  {
    slug: "haletails",
    name: "HaleTails",
    category: "pets-and-animal-services",
    summary: "Pet business. The owner introduced herself as Ellie.",
    offer: "A pet business. The post said: “Hi, I'm Ellie, owner of HaleTails”, with photos.",
    groups: ["wilmslow-in-business"],
  },
  {
    slug: "carla-north",
    name: "Carla North",
    category: "pets-and-animal-services",
    summary: "Personalised pet gifts and branded workwear.",
    offer: "Personalised pet gifts and branded workwear.",
    groups: ["wilmslow-in-business"],
  },
  {
    slug: "kumon-wilmslow",
    name: "Kumon Wilmslow",
    category: "children-education-and-family",
    summary: "Posted an end-of-year wrap-up.",
    offer: "A Kumon centre in Wilmslow. The post was an end-of-year wrap-up.",
    area: "Wilmslow",
    groups: ["whats-on-wilmslow"],
    schemaType: "EducationalOrganization",
  },
  {
    slug: "toddler-sense-east-cheshire",
    name: "Toddler Sense East Cheshire",
    category: "children-education-and-family",
    summary: "Posted a stay-and-play session in Wilmslow.",
    offer: "Stay-and-play sessions. A post mentioned a session in Wilmslow.",
    area: "Wilmslow",
    groups: ["whats-on-wilmslow"],
  },
  {
    slug: "birth-baby-and-you",
    name: "Birth Baby & You",
    category: "children-education-and-family",
    summary: "Antenatal support for March to June 2027 due dates. Named with Eleanor Dixon-Rowland.",
    offer: "Antenatal support for due dates from March to June 2027.",
    groups: ["wilmslow-hub"],
  },
  {
    slug: "pitter-patter-kids",
    name: "Pitter Patter Kids",
    category: "children-education-and-family",
    summary: "Posted Christmas opening hours. Website given as www.pitterpatterkids.co.uk. Named with Rachel Davies.",
    offer: "A children's business. The post mentioned Christmas opening hours and the website www.pitterpatterkids.co.uk.",
    website: "https://www.pitterpatterkids.co.uk",
    groups: ["the-best-of-wilmslow-cheshire"],
    schemaType: "Store",
  },
  {
    slug: "wilmslow-kids-discos",
    name: "Wilmslow Kids Discos",
    category: "children-education-and-family",
    summary: "Kids' disco parties in Wilmslow. Named with Steve Burton.",
    offer: "Kids' disco parties in Wilmslow.",
    area: "Wilmslow",
    groups: ["the-best-of-wilmslow-cheshire"],
  },
  {
    slug: "embers-gift-emporium",
    name: "Embers Gift Emporium",
    category: "retail-gifts-and-personal-services",
    summary: "Posted a good-morning message.",
    offer: "A gift shop. The scanned post was a good-morning message.",
    groups: ["discover-the-best-of-cheshire"],
    schemaType: "Store",
  },
  {
    slug: "the-collection-room",
    name: "The Collection Room",
    category: "retail-gifts-and-personal-services",
    summary: "Posted a Christmas thank-you.",
    offer: "A local business that posted a Christmas thank-you. The scan did not describe the goods in more detail.",
    groups: ["wilmslow-knutsford-bramhall-professionals"],
    schemaType: "Store",
  },
  {
    slug: "harper-and-co-hairdressing",
    name: "Harper & Co Hairdressing",
    category: "retail-gifts-and-personal-services",
    summary: "Posted that it was open on Christmas Eve.",
    offer: "Hairdressing. A 24 December post said the salon was open on Christmas Eve.",
    groups: ["wilmslow-knutsford-bramhall-professionals", "wilmslow-in-business"],
    schemaType: "HealthAndBeautyBusiness",
  },
  {
    slug: "bespoke-seamstress",
    name: "Bespoke seamstress",
    category: "retail-gifts-and-personal-services",
    summary: "Posted about taking up joggers and alterations.",
    offer: "Alterations, including joggers taken up.",
    groups: ["wilmslow-knutsford-bramhall-professionals"],
  },
  {
    slug: "the-hidden-barn-at-94",
    name: "The Hidden Barn at 94",
    category: "events-venues-and-entertainment",
    summary: "Posted about wedding venue enquiries.",
    offer: "A wedding venue taking enquiries.",
    groups: ["whats-on-wilmslow"],
    schemaType: "EventVenue",
  },
  {
    slug: "wilmslow-artisan-market",
    name: "Wilmslow Artisan Market",
    category: "events-venues-and-entertainment",
    summary: "Posted about the last market of 2026.",
    offer: "A local artisan market. The post mentioned the last market of 2026.",
    groups: ["whats-on-wilmslow"],
  },
  {
    slug: "aleen-imaan",
    name: "Aleen Imaan",
    category: "events-venues-and-entertainment",
    summary: "Posted about promoting a stall event.",
    offer: "Promoted a stall event in Discover the Best of Cheshire.",
    groups: ["discover-the-best-of-cheshire"],
  },
  {
    slug: "buddies-group",
    name: "Buddies-group",
    category: "events-venues-and-entertainment",
    summary: "Golf buddies hole-in-one challenge and buddies-group.co.uk.",
    offer:
      "A leisure group. Posts mentioned a golf-buddies.co.uk hole-in-one challenge at £3 and buddies-group.co.uk.",
    website: "https://buddies-group.co.uk",
    websites: ["https://golf-buddies.co.uk", "https://buddies-group.co.uk"],
    groups: ["discover-the-best-of-cheshire"],
  },
  {
    slug: "cheshires-golden-triangle",
    name: "Cheshire's Golden Triangle",
    category: "business-services-and-networking",
    summary: "Posted a networking message. Sidebar events named CGT breakfasts in 2027.",
    offer:
      "A networking group. It posted a networking message in What's On Wilmslow. The group sidebar listed CGT New Year Networking on 5 January 2027 at the DeTrafford Arms, Alderley Edge, and a CGT February networking breakfast on 5 February 2027 at The Bull's Head, Wilmslow.",
    groups: ["whats-on-wilmslow"],
  },
  {
    slug: "trade-book-uk",
    name: "Trade Book UK",
    category: "business-services-and-networking",
    summary: "Recruiting tradespeople for tradebookuk.com.",
    offer: "A trade directory recruiting tradespeople for tradebookuk.com.",
    website: "https://tradebookuk.com",
    groups: ["discover-the-best-of-cheshire"],
  },
  {
    slug: "bexmarketing",
    name: "BexMarketing",
    category: "business-services-and-networking",
    summary: "Posted about women's networking events for 2027.",
    offer: "Marketing and women's networking events for 2027.",
    groups: ["the-best-of-wilmslow-cheshire"],
  },
  {
    slug: "wilmslow-health-centre",
    name: "Wilmslow Health Centre",
    category: "health",
    summary: "Posted a food-safety tip on washing raw turkey.",
    offer:
      "A local health centre. A 20 December post gave a food-safety tip on washing raw turkey. This page is not medical advice.",
    area: "Wilmslow",
    groups: ["whats-on-wilmslow", "wilmslow-hub"],
    schemaType: "MedicalClinic",
  },
];

const categoriesBySlug = new Map(categories.map((category) => [category.slug, category]));
const businessesBySlug = new Map(businesses.map((business) => [business.slug, business]));

export function getCategory(slug: string): DirectoryCategory | undefined {
  return categoriesBySlug.get(slug as CategorySlug);
}

export function getBusiness(slug: string): DirectoryBusiness | undefined {
  return businessesBySlug.get(slug);
}

export function getBusinessesByCategory(slug: CategorySlug): DirectoryBusiness[] {
  return businesses.filter((business) => business.category === slug);
}

export function getBusinessGroups(business: DirectoryBusiness): FacebookGroup[] {
  return business.groups
    .map((slug) => getGroup(slug))
    .filter((group): group is FacebookGroup => Boolean(group));
}

export function categoryPath(slug: CategorySlug): string {
  return `/directory/${slug}`;
}

export function businessPath(slug: string): string {
  return `/directory/business/${slug}`;
}

export function searchBusinesses(query: string, category?: string): DirectoryBusiness[] {
  const needle = query.trim().toLowerCase();
  return businesses.filter((business) => {
    if (category && category !== "all" && business.category !== category) return false;
    if (!needle) return true;
    const haystack = [business.name, business.summary, business.offer, business.area ?? ""]
      .join(" ")
      .toLowerCase();
    return haystack.includes(needle);
  });
}

if (businesses.length !== 55) {
  throw new Error(`The directory should list 55 verified businesses, found ${businesses.length}.`);
}
