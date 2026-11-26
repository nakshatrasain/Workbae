/**
 * ──────────────────────────────────────────────────────────────
 *  Workbae — all editable content lives here.
 *  Change text, prices, contact details and photos in this file;
 *  components only read from it.
 *
 *  Search this file for "TODO" to find everything still to fill.
 * ──────────────────────────────────────────────────────────────
 */

/* ---------- Interest options (shared by plans, floors and the form) ---------- */
export const interests = [
  { id: "desk", label: "Dedicated desk" },
  { id: "cabin", label: "Private cabin" },
  { id: "team", label: "Team office" },
  { id: "meeting", label: "Meeting room" },
  { id: "daypass", label: "Day pass" },
  { id: "event", label: "Event or workshop space" },
] as const;
export type InterestId = (typeof interests)[number]["id"];

export const teamSizes = ["Just me", "2–5", "6–15", "15+"] as const;
export const startWhen = ["This week", "This month", "Next 1–3 months", "Just exploring"] as const;

/* ---------- Photos ---------- */
/**
 * Drop real photos into /public/photos/ and set `src` (e.g. "/photos/desks-morning.jpg").
 * Until `src` is set, a warm designed placeholder shows `label`.
 * ratio must be one of the project ratios: "4/5" | "16/9" | "1/1".
 * position = object-position focal point for the crop.
 */
export type Photo = {
  src?: string; // TODO: add real photo
  alt: string;
  label: string;
  ratio: "4/5" | "16/9" | "1/1";
  position?: string;
};

const photo = (p: Photo) => p;

/* ---------- Site ---------- */
export const site = {
  name: "Workbae",
  // TODO: replace with SVG logo path, e.g. "/logo.svg". Until then a typeset wordmark is used.
  logo: null as string | null,
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://workbae.vercel.app", // TODO: final domain

  seo: {
    title: "Workbae — Premium coworking in Malviya Nagar, Jaipur",
    description:
      "Premium coworking space in Malviya Nagar, Jaipur. Dedicated desks from ₹5,999/month, private cabins and meeting rooms on Tonk Road. Book a visit.",
  },

  address: {
    line1: "K-22, Income Tax Colony, Tonk Road",
    line2: "Near Durgapura Bus Stand, Malviya Nagar",
    city: "Jaipur",
    state: "Rajasthan",
    postcode: "302018",
    short: "Tonk Road, Malviya Nagar",
    // TODO: paste the exact Google Maps share link
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Workbae+K-22+Income+Tax+Colony+Tonk+Road+Malviya+Nagar+Jaipur+302018",
    // TODO confirm coordinates (approximate, near Durgapura Bus Stand)
    geo: { lat: 26.8467, lng: 75.8044 },
  },

  hours: {
    label: "Mon–Sat, 9:30 AM – 8:30 PM",
    short: "Mon–Sat, 9:30–8:30",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:30",
    closes: "20:30",
  },

  contact: {
    // TODO: real WhatsApp number, digits only with country code (e.g. "919876543210")
    whatsapp: "910000000000",
    // TODO: display version of the phone number
    phoneDisplay: "+91 00000 00000",
    // TODO: real email
    email: "hello@workbae.in",
    // TODO: real Instagram handle (without @)
    instagram: "workbae",
  },

  hero: {
    /** Pick the headline by index. Others kept for A/B testing. */
    headlineIndex: 0,
    headlines: [
      "Your best work needs a better address.",
      "Work like you've already made it.",
      "A premium workplace on Tonk Road.",
    ],
    subhead: "A calm, fully-serviced workspace in Malviya Nagar for founders, freelancers and small teams.",
    primaryCta: "Book a visit",
    secondaryCta: "See the spaces",
    priceFrom: "₹5,999/mo",
    posterAlt:
      "A white architectural model of the three-storey Workbae building, warm light glowing from its glass floors.",
  },

  nav: [
    { label: "Spaces", href: "#spaces" },
    { label: "Amenities", href: "#amenities" },
    { label: "Location", href: "#location" },
  ],

  /* ---------- Floors (3D exploded section). Order = scroll order, top floor first. ---------- */
  floors: [
    {
      level: 3,
      name: "Third floor",
      title: "The coworking floor",
      // TODO confirm floor details
      body: "Dedicated desks by the windows, 4-seater private cabins and bookable meeting rooms — all on one bright, quiet floor.",
      forWho: "For founders, freelancers and small teams who want a desk that's theirs.",
      features: ["Dedicated desks", "4-seater cabins", "Meeting rooms", "Phone booths"],
      cta: "Enquire about this floor",
      interest: "desk" as InterestId,
    },
    {
      level: 2,
      name: "Second floor",
      title: "A whole floor for your team",
      // TODO confirm floor details
      body: "A full floor now opening up for teams — your own space in the building, with every Workbae amenity included.",
      forWho: "For growing teams of 10+ who need room to settle in.",
      features: ["Full-floor office", "Room for your whole team", "All amenities included"],
      cta: "Enquire about this floor",
      interest: "team" as InterestId,
    },
    {
      level: 1,
      name: "First floor",
      title: "Home to a resident company",
      // TODO confirm floor details
      body: "The first floor is home to a resident company. Ask us if you'd like to hear when space opens up.",
      forWho: "Currently occupied. Ask us about upcoming availability.",
      features: ["Resident team", "Private floor"],
      cta: "Ask about availability",
      interest: "team" as InterestId,
    },
  ],

  /* ---------- Plans ---------- */
  plans: [
    {
      id: "desk" as InterestId,
      name: "Dedicated Desk",
      price: "₹5,999",
      unit: "per seat / month",
      blurb: "Your own desk on the coworking floor. Leave your things, come back tomorrow, it's still yours.",
      includes: ["Your own fixed desk", "High-speed Wi-Fi & power backup", "Tea, coffee & pantry", "Meeting room access"],
      anchor: true,
      cta: "Get pricing",
      photo: photo({
        alt: "A row of dedicated desks by the window on the third floor in soft morning light.",
        label: "3rd floor open desks, morning light",
        ratio: "16/9",
        position: "40% 50%",
      }),
    },
    {
      id: "cabin" as InterestId,
      name: "Private Cabin",
      price: "On request", // TODO price
      unit: "4-seater",
      blurb: "A closed cabin for four. Your team, your door, the whole building's amenities.",
      includes: ["Private 4-seater cabin", "All desk amenities"],
      cta: "Get pricing",
      photo: photo({
        alt: "A 4-seater private cabin with a glass door and warm desk lamps.",
        label: "4-seater cabin through the glass door",
        ratio: "4/5",
        position: "50% 50%",
      }),
    },
    {
      id: "team" as InterestId,
      name: "Team Floor",
      price: "On request", // TODO price
      unit: "full floor",
      blurb: "An entire floor for your team, opening up now.",
      includes: ["The full 2nd floor", "All amenities included"],
      cta: "Get pricing",
    },
    {
      id: "meeting" as InterestId,
      name: "Meeting Room",
      price: "On request", // TODO hourly price
      unit: "by the hour",
      blurb: "Pitch, interview or run a workshop in a quiet, private room.",
      includes: ["Bookable for members & visitors"],
      cta: "Get pricing",
    },
    {
      id: "daypass" as InterestId,
      name: "Day Pass",
      price: "On request", // TODO price
      unit: "per day",
      blurb: "Try the space for a day before you commit.",
      includes: ["Any open desk, 9:30–8:30"],
      cta: "Get pricing",
    },
  ],

  /* ---------- Amenities (icon keys map to components/icons/AmenityIcon.tsx) ---------- */
  amenities: [
    { icon: "wifi", label: "High-speed Wi-Fi" },
    { icon: "power", label: "Power backup" },
    { icon: "ac", label: "Air conditioning" },
    { icon: "meeting", label: "Meeting rooms" },
    { icon: "coffee", label: "Tea & coffee" },
    { icon: "water", label: "Drinking water" },
    { icon: "pantry", label: "Pantry" },
    { icon: "printer", label: "Printer" },
    { icon: "plug", label: "Charging points everywhere" },
    { icon: "parking", label: "2- & 4-wheeler parking" },
    { icon: "booth", label: "Phone booths (limited)" },
    { icon: "washroom", label: "Separate washrooms" },
    { icon: "security", label: "Security staff" },
    { icon: "safety", label: "Fire safety & first aid" },
  ] as const,

  /* ---------- A day at Workbae ---------- */
  day: [
    {
      time: "9:30 AM",
      title: "Arrive, coffee, settle in",
      body: "Park downstairs, say hello, take your coffee to the same desk you left last night.",
      photo: photo({ alt: "A cup of coffee on a desk by the window at 9:30 in the morning.", label: "Coffee on a desk, 9:30 AM window light", ratio: "4/5", position: "50% 60%" }),
    },
    {
      time: "11:00 AM",
      title: "Deep work",
      body: "Headphones on. The floor goes quiet, the Wi-Fi doesn't.",
      photo: photo({ alt: "A person working on a laptop with headphones at a dedicated desk.", label: "Member at desk, headphones, side light", ratio: "4/5", position: "45% 40%" }),
    },
    {
      time: "2:30 PM",
      title: "Client meeting",
      body: "Walk your client into a meeting room that makes your business look as serious as it is.",
      photo: photo({ alt: "A meeting room with a table set for four and a screen on the wall.", label: "Meeting room, door half open", ratio: "4/5", position: "50% 50%" }),
    },
    {
      time: "6:00 PM",
      title: "Workshop or meetup",
      body: "Some evenings the floor fills with builders — talks, demos, AI workshops.",
      photo: photo({ alt: "A small group at an evening workshop, watching a presenter.", label: "Evening workshop, warm lamps on", ratio: "4/5", position: "50% 45%" }),
    },
    {
      time: "8:30 PM",
      title: "Wind down",
      body: "Close the laptop. Leave the desk exactly as it is. Same seat tomorrow.",
      photo: photo({ alt: "An empty desk at dusk with a lamp still glowing.", label: "Empty desk at dusk, lamp on", ratio: "4/5", position: "50% 55%" }),
    },
  ],

  /* ---------- Community ---------- */
  community: {
    // TODO confirm copy
    eyebrow: "Community",
    title: "Where Jaipur's builders meet.",
    body: "Workbae hosts workshops and builder meetups — hands-on AI and Claude sessions, founder evenings and small, useful talks.",
    events: [
      // TODO confirm: replace with real past / upcoming events
      { kind: "Workshop", title: "Building with AI and Claude", note: "Hands-on, bring a laptop" },
      { kind: "Meetup", title: "Builder evenings", note: "Founders, devs and designers from Jaipur" },
      { kind: "Talk", title: "Small talks, real numbers", note: "Operators sharing what worked" },
    ],
    photos: [
      photo({ alt: "A workshop in progress on the coworking floor, laptops open.", label: "Workshop, wide, from the back of the room", ratio: "16/9", position: "50% 40%" }),
      photo({ alt: "Close-up of a notebook and laptop during a meetup.", label: "Detail: notebook + laptop at a meetup", ratio: "1/1", position: "50% 50%" }),
    ],
  },

  /**
   * ---------- Testimonials ----------
   * Section hides automatically while this is empty. Never add invented quotes.
   * Shape: { quote: "...", name: "...", role: "...", company: "...", photo?: "/photos/..." }
   */
  testimonials: [] as { quote: string; name: string; role: string; company?: string; photo?: string }[], // TODO

  /* ---------- Location ---------- */
  // distance "TODO" (or empty) is hidden on the page until you fill it in
  landmarks: [
    // TODO: confirm distances
    { name: "Durgapura Bus Stand", distance: "Right nearby" },
    { name: "Tonk Road", distance: "On the main road" },
    { name: "Malviya Nagar", distance: "TODO" },
    { name: "Jaipur Airport", distance: "TODO" },
    { name: "Gandhi Nagar Railway Station", distance: "TODO" },
  ],

  /* ---------- FAQ ---------- */
  faq: [
    { q: "What are your hours?", a: "Monday to Saturday, 9:30 AM to 8:30 PM." },
    {
      q: "What's included with a dedicated desk?",
      a: "Your own fixed desk and chair, high-speed Wi-Fi, power backup, air conditioning, tea and coffee, drinking water, pantry, printer access, charging points and access to meeting rooms. Desks start at ₹5,999 per seat per month.",
    },
    { q: "Is there parking?", a: "Yes — parking for both 2-wheelers and 4-wheelers." },
    {
      q: "How do I book a visit?",
      a: "Fill in the short form on this page or message us on WhatsApp. We'll call you within a few hours to fix a time that suits you.",
    },
    {
      q: "Do you have cabins for teams?",
      a: "Yes. We have 4-seater private cabins on the third floor, and the full second floor is opening up for larger teams.",
    },
    { q: "Can I book a meeting room?", a: "Yes, meeting rooms can be booked by members and visitors. Ask us for hourly rates." },
    { q: "What's the minimum term?", a: "TODO: confirm minimum term." }, // TODO — hidden on the page while the answer starts with "TODO"
  ],

  footer: { madeIn: "Made in Jaipur" },
};

export type Site = typeof site;
export const headline = site.hero.headlines[site.hero.headlineIndex];
export const proofLine = `${site.address.short} · ${site.hours.short} · Desks from ${site.hero.priceFrom}`;
