/**
 * Public and private Wilmslow-area Facebook groups.
 * Facts checked on 24 December 2026 from public group pages.
 * British English.
 */

export const groupsCheckedOn = "2026-12-24";

export const groupsCheckedOnLabel = "24 December 2026";

export type FacebookGroup = {
  slug: string;
  name: string;
  url: string;
  visibility: "public" | "private";
  membersLabel: string;
  membersExact?: number;
  activity?: string;
  summary: string;
  postingRules: string[];
  notes?: string;
};

export const publicGroups: FacebookGroup[] = [
  {
    slug: "whats-on-wilmslow",
    name: "What's On Wilmslow",
    url: "https://www.facebook.com/groups/whatsonwilmslow",
    visibility: "public",
    membersLabel: "16,563",
    membersExact: 16563,
    activity: "13 posts on the day of the scan, 297 a month",
    summary:
      "A public listings group for businesses and events based in or close to SK9. Recent posts mixed local venues, classes, markets and civic notes.",
    postingRules: [
      "Only posts from businesses and events based in or close to SK9 are allowed.",
    ],
  },
  {
    slug: "discover-the-best-of-cheshire",
    name: "Discover the Best of Cheshire business directory",
    url: "https://www.facebook.com/groups/1448419111848383/",
    visibility: "public",
    membersLabel: "10,372",
    membersExact: 10372,
    activity: "49 posts on the day of the scan, 2,092 a month",
    summary:
      "A Cheshire-wide public business directory, formerly listed as the Wilmslow Business Community Group. Created by Valerie Kilby.",
    postingRules: [],
    notes: "This group covers Cheshire more widely than SK9 alone.",
  },
  {
    slug: "wilmslow-hub",
    name: "Wilmslow Hub",
    url: "https://www.facebook.com/groups/1932437730418344/",
    visibility: "public",
    membersLabel: "44,556",
    membersExact: 44556,
    activity: "51 posts on the day of the scan, 1,009 a month",
    summary:
      "The largest public Wilmslow group in this scan. Local conversation sits alongside a tightly controlled weekly slot for business ads.",
    postingRules: [
      "Business ads are allowed on Wednesdays only. Submit by 10pm for approval.",
      "The business must be local to Wilmslow and the post must state the location.",
      "One post a week per business.",
      "No buy and sell, MLM, franchises, weight loss, cosmetic surgery or gambling.",
      "Food businesses need an FSA rating or hygiene certificate.",
      "Registered charities only.",
    ],
  },
  {
    slug: "wilmslow-knutsford-bramhall-professionals",
    name: "Wilmslow, Knutsford, Bramhall Professionals",
    url: "https://www.facebook.com/groups/688710571574989/",
    visibility: "public",
    membersLabel: "19.5K",
    summary:
      "A public group for people looking for professional companies in the Wilmslow, Knutsford and Bramhall areas to provide quality trades and services.",
    postingRules: [],
  },
  {
    slug: "wilmslow-in-business",
    name: "Wilmslow in Business",
    url: "https://www.facebook.com/groups/481024159782994/",
    visibility: "public",
    membersLabel: "11.3K",
    summary:
      "A public group created to promote Wilmslow business. Primarily the High Street, but all local services and businesses.",
    postingRules: [],
  },
  {
    slug: "advertise-your-business-wilmslow-cheshire",
    name: "Advertise your Business Wilmslow / Cheshire",
    url: "https://www.facebook.com/groups/390643474934624/",
    visibility: "public",
    membersLabel: "5.4K",
    summary:
      "A public advertising group for businesses around Wilmslow and Cheshire. Only two recent posts had loaded at the time of the scan.",
    postingRules: [],
  },
  {
    slug: "small-business-handforth-and-wilmslow",
    name: "Small business Handforth and Wilmslow Group",
    url: "https://www.facebook.com/groups/3565610760369314/",
    visibility: "public",
    membersLabel: "1.7K",
    summary: "A public group for business-to-business promotion in Handforth and Wilmslow.",
    postingRules: [],
  },
  {
    slug: "the-best-of-wilmslow-cheshire",
    name: "The best of Wilmslow Cheshire",
    url: "https://www.facebook.com/groups/2980765488876679/",
    visibility: "public",
    membersLabel: "5.3K",
    summary:
      "Run by Shop Local Wilmslow Cheshire. It covers Knutsford, Cheadle and Wilmslow, and works with suppliers, housekeepers, decorators, PAs, beauty therapists, mobile valeters and house builders.",
    postingRules: [],
  },
  {
    slug: "wilmslow-independent-businesses",
    name: "Wilmslow independent businesses",
    url: "https://www.facebook.com/groups/967512614178236/",
    visibility: "public",
    membersLabel: "529",
    membersExact: 529,
    summary:
      "A free public platform for independent businesses based in Wilmslow and Handforth, plus recommendations and referrals.",
    postingRules: [],
  },
  {
    slug: "shop-wilmslow-and-alderley-edge",
    name: "Shop Wilmslow and Alderley Edge",
    url: "https://www.facebook.com/groups/ShopWilmslowandAlderleyEdge/",
    visibility: "public",
    membersLabel: "978",
    membersExact: 978,
    summary:
      "A public place for people to post businesses from the area and talk about shops and products. At the time of the scan, almost all recent posts were reposts from Congleton News and Views.",
    postingRules: [],
  },
];

export const privateGroups: FacebookGroup[] = [
  {
    slug: "wilmslow-ask-for-a-tradesman",
    name: "WILMSLOW - ask for a tradesman",
    url: "https://www.facebook.com/groups/137327706424148/",
    visibility: "private",
    membersLabel: "11K",
    activity: "20 posts a day",
    summary:
      "A private local group for asking after tradespeople. It was found in search and not joined for this scan, so posting rules were not read.",
    postingRules: [],
  },
  {
    slug: "wilmslow-recycle-upcycle-freeecycle",
    name: "Wilmslow Recycle, Upcycle, Freee-cycle",
    url: "https://www.facebook.com/groups/2050731205147221/",
    visibility: "private",
    membersLabel: "9K",
    activity: "20+ posts a day",
    summary:
      "A private local reuse group. It was found in search and not joined for this scan, so posting rules were not read.",
    postingRules: [],
  },
  {
    slug: "wilmslow-hale-community-group",
    name: "Wilmslow Hale Community Group",
    url: "https://www.facebook.com/groups/241488579844437/",
    visibility: "private",
    membersLabel: "2.4K",
    activity: "4 posts a day",
    summary:
      "A private community group for Wilmslow and Hale. It was found in search and not joined for this scan, so posting rules were not read.",
    postingRules: [],
  },
  {
    slug: "alderley-edge-and-wilmslow-chat",
    name: "Alderley Edge and Wilmslow Chat",
    url: "https://www.facebook.com/groups/362421365421290/",
    visibility: "private",
    membersLabel: "781",
    membersExact: 781,
    activity: "1 post a day",
    summary:
      "A smaller private chat group for Alderley Edge and Wilmslow. It was found in search and not joined for this scan, so posting rules were not read.",
    postingRules: [],
  },
];

export type CommunityPoster = {
  name: string;
  summary: string;
  groups: string[];
};

export const communityPosters: CommunityPoster[] = [
  {
    name: "Wilmslow Town Council",
    summary: "Posted a Christmas and New Year message. Civic and council notes, not a commercial listing.",
    groups: ["whats-on-wilmslow", "wilmslow-hub"],
  },
  {
    name: "Handforth Miniature Railway",
    summary:
      "Posted that trains were running at Meriton Park, SK9 3HY, on 20 December from 11am to 3pm. A community events listing.",
    groups: ["whats-on-wilmslow"],
  },
  {
    name: "Harmony Revival",
    summary:
      "A community choir. Posted open rehearsals on 13 and 20 January at Hazel Grove Methodist Church, Stockport.",
    groups: ["whats-on-wilmslow", "wilmslow-knutsford-bramhall-professionals"],
  },
  {
    name: "Knutsford Young Farmers",
    summary: "Posted event clips. Community and youth, not a commercial directory listing.",
    groups: ["whats-on-wilmslow"],
  },
  {
    name: "Wilmslow and District Rotary",
    summary: "Posted a community note. Charity and civic, not a commercial directory listing.",
    groups: ["whats-on-wilmslow"],
  },
  {
    name: "Pawprints to Freedom",
    summary:
      "Also named with Safe Haven Kennels. Posted a dog rescue appeal. Charity and animal rescue, not a commercial directory listing.",
    groups: ["wilmslow-hub"],
  },
];

export type LocalEvent = {
  name: string;
  startDate: string;
  location?: string;
  summary: string;
  sourceGroup: string;
};

/** Dated events mentioned in the 24 December 2026 scan. Times were not given unless noted. */
export const scannedEvents: LocalEvent[] = [
  {
    name: "How to create your BEST YEAR YET",
    startDate: "2026-12-30",
    summary: "Listed in the What's On Wilmslow sidebar. A start time was not shown in the scan.",
    sourceGroup: "whats-on-wilmslow",
  },
  {
    name: "CGT New Year Networking",
    startDate: "2027-01-05",
    location: "DeTrafford Arms, Alderley Edge",
    summary: "Listed in the What's On Wilmslow sidebar.",
    sourceGroup: "whats-on-wilmslow",
  },
  {
    name: "Harmony Revival open rehearsal",
    startDate: "2027-01-13",
    location: "Hazel Grove Methodist Church, Stockport",
    summary: "Harmony Revival posted choir open rehearsals on 13 and 20 January.",
    sourceGroup: "whats-on-wilmslow",
  },
  {
    name: "Harmony Revival open rehearsal",
    startDate: "2027-01-20",
    location: "Hazel Grove Methodist Church, Stockport",
    summary: "Harmony Revival posted choir open rehearsals on 13 and 20 January.",
    sourceGroup: "whats-on-wilmslow",
  },
  {
    name: "CGT February networking breakfast",
    startDate: "2027-02-05",
    location: "The Bull's Head, Wilmslow",
    summary: "Listed in the What's On Wilmslow sidebar.",
    sourceGroup: "whats-on-wilmslow",
  },
];

const groupsBySlug = new Map(
  [...publicGroups, ...privateGroups].map((group) => [group.slug, group]),
);

export function getGroup(slug: string): FacebookGroup | undefined {
  return groupsBySlug.get(slug);
}

export function getPublicGroup(slug: string): FacebookGroup | undefined {
  return publicGroups.find((group) => group.slug === slug);
}
