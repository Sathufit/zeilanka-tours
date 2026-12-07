/* ────────────────────────────────────────────────────────────────────────────
   EVERYTHING ON THE SITE IS EDITED HERE.

   • Text: change anything between the "quotes".
   • Photos: put the file in /public/images, then use "/images/your-file.jpg".
     Any size works (about 2400px wide is ideal); smaller versions are made
     automatically when the site is built.
   • alt: describe the photo in a few words, for Google and for blind visitors.
   • credit: only needed for photos you did not take. Delete it for your own.
   • Links you don't have: leave them as "" and they disappear from the site.
   ──────────────────────────────────────────────────────────────────────────── */

export type Photo = {
  src: string;
  alt: string;
  credit?: { by: string; license: string; licenseUrl: string; source: string };
};

export type Tour = {
  id: string; // used in the page link, e.g. #cultural-triangle. Lowercase, no spaces.
  title: string;
  duration: string;
  summary: string;
  route: string[];
  highlights: string[];
  plan: string[]; // step by step, shown when the visitor opens "How the day goes"
  photo: Photo;
  kind?: "transfer"; // for transport rather than a tour (changes what Google is told)
};

const CC_BY = { license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0" };
const CC_BY_SA = { license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" };
const CC_BY_2 = { license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0" };
const CC_BY_SA_3 = { license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0" };
const CC0 = { license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" };
const FAL = { license: "Free Art License", licenseUrl: "https://artlibre.org/licence/lal/en" };
const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

/* ── PHOTOS ── your own photos have no credit. Ones with a credit are still
   placeholders from Wikimedia Commons: swap them for yours when you have them. */
const photos = {
  hero: {
    src: "/images/bay-palm.jpg",
    alt: "Palm tree leaning over the calm blue water of Jungle Beach near Galle, with a small boat moored below",
  },
  guide: { src: "/images/guide.jpg", alt: "Portrait placeholder for the tour guide" },
  galle: { src: "/images/galle-lighthouse.jpg", alt: "The white lighthouse and palm trees on the ramparts of Galle Fort" },
  littleAdamsPeak: {
    src: "/images/little-adams-peak.jpg",
    alt: "Green mountain ridge seen from Little Adam's Peak, Ella",
    credit: { by: "A.Savin", ...FAL, source: commons("SL_Ella_asv2020-01_img26_View_from_Little_Adams_Peak.jpg") },
  },
  udawalawe: {
    src: "/images/udawalawe-elephants.jpg",
    alt: "Wild elephant and calf in the grassland of Udawalawe National Park",
    credit: { by: "Ganiarachchi", ...CC_BY_SA, source: commons("Udawalawe_national_park.jpg") },
  },
  yala: {
    src: "/images/yala-leopard.jpg",
    alt: "Leopard sitting in the shade in Yala National Park",
    credit: { by: "AdrianRanasinghe", ...CC_BY_SA, source: commons("Srilankan_leopard_in_Yala_National_Park_1.jpg") },
  },
  expressway: {
    src: "/images/airport-expressway.jpg",
    alt: "Open road on the expressway between Colombo and the airport",
    credit: { by: "Abstractlife0410", ...CC_BY_SA_3, source: commons("CKE_EO3.jpg") },
  },
  colombo: {
    src: "/images/colombo-skyline.jpg",
    alt: "Colombo city lights at night, seen from the Lotus Tower",
    credit: { by: "Thilina Alagiyawanna", ...CC0, source: commons("A_view_of_Colombo%27s_skyline_from_the_Lotus_Tower.jpg") },
  },
  kandy: {
    src: "/images/kandy-temple.jpg",
    alt: "The Temple of the Tooth beside Kandy Lake",
    credit: { by: "Dan arndt", ...CC_BY_SA, source: commons("Kandy_Lake_-_Temple_of_the_Tooth.jpg") },
  },
  whale: {
    src: "/images/whale-tail.jpg",
    alt: "Tail of a blue whale as it dives off Mirissa",
    credit: { by: "Arian Zwegers", ...CC_BY_2, source: commons("Mirissa,_whale_watching,_blue_whale_(6917912897).jpg") },
  },
  pinnawala: {
    src: "/images/pinnawala-elephants.jpg",
    alt: "Elephant herd bathing in the river at Pinnawala",
    credit: { by: "Amila Tennakoon", ...CC_BY_2, source: commons("Pinnawala_elephant_orphanage.jpg") },
  },
  turtle: { src: "/images/sea-turtle.jpg", alt: "Baby sea turtles swimming in shallow water at a turtle conservation centre" },
  maduRiver: { src: "/images/madu-mangroves.jpg", alt: "Boat passing through a tunnel of mangrove roots on the Madu River" },
  moonstone: { src: "/images/moonstone.jpg", alt: "Polished moonstones glowing white on a black cloth" },
  masks: { src: "/images/masks.jpg", alt: "Wall of hand-carved and painted traditional Sri Lankan masks" },
  maskPortrait: { src: "/images/mask-portrait.jpg", alt: "Old carved wooden demon masks on display in a mask museum" },
  teaEstate: { src: "/images/tea-estate.jpg", alt: "Rows of tea bushes in front of a tea factory" },
  teaTasting: { src: "/images/tea-tasting.jpg", alt: "Tea tasting with jars of dry leaf, brewed leaves and cups of different teas" },
  teaHills: { src: "/images/tea-hills.jpg", alt: "Tea bushes and boulders on a green hillside under a cloudy sky" },
  kayakRiver: { src: "/images/kayak-river.jpg", alt: "Calm river between mangrove forest, reflecting the clouds" },
  galleBastion: { src: "/images/galle-bastion.jpg", alt: "Stone path leading to an old bastion inside Galle Fort" },
  galleSeaWall: { src: "/images/galle-sea-wall.jpg", alt: "Galle Fort sea wall curving along the water towards the lighthouse" },
  dambullaCave: { src: "/images/dambulla-cave.jpg", alt: "Painted ceiling and Buddha statues inside the Dambulla cave temple" },
  dambullaTemple: { src: "/images/dambulla-temple.jpg", alt: "White entrance buildings of the Dambulla cave temple under a huge overhanging rock" },
  cavePaintings: { src: "/images/cave-paintings.jpg", alt: "Rows of colourful old murals on a temple wall" },
  peacePagoda: { src: "/images/peace-pagoda.jpg", alt: "White peace pagoda with purple lotus flowers held in front" },
  goldenBuddha: { src: "/images/golden-buddha.jpg", alt: "Giant golden Buddha statue rising above a temple roof" },
  spiceStall: { src: "/images/spice-stall.jpg", alt: "Baskets of cinnamon, spices and herbs at a market stall" },
  turtleHatchlings: { src: "/images/turtle-hatchlings.jpg", alt: "Dozens of baby sea turtles in a hatchery tank" },
  beachSunset: { src: "/images/beach-sunset.jpg", alt: "Sun setting over the sea on the south coast" },
} satisfies Record<string, Photo>;

export const site = {
  /* ── YOUR WEBSITE ADDRESS ── no slash at the end. Used for Google and sharing. */
  url: "https://www.example.com",

  /* ── SEARCH & SOCIAL SHARING ── */
  seo: {
    title: "Zeilanka Tours | Private Sri Lanka Tours & Safaris", // under 60 characters
    description:
      "Zeilanka Tours: Galle Fort, tea estates, kayaking, Yala and Udawalawe safaris, Ella, Kandy and airport transfers in Sri Lanka. Ask on WhatsApp.", // under 160
    businessName: "Zeilanka Tours",
    shareImage: photos.hero as Photo, // cropped to 1200x630 automatically
  },

  /* ── THE GUIDE ── */
  guide: {
    name: "Kaveesh",
    jobTitle: "Tour guide",
    licenceNumber: "SLTDA/XXX/0000", // "" hides it
    yearsOfExperience: 0, // 0 hides it
    languages: ["English", "Sinhala"],
    areasCovered: ["Galle and the south coast", "Yala", "Udawalawe", "Colombo", "Kandy", "Ella"],
  },

  /* ── CONTACT ── write numbers with the country code; links are built from them. */
  contact: {
    whatsapp: "+94 77 000 0000",
    phone: "+94 77 000 0000",
    email: "hello@example.com",
    town: "", // your base town, once decided
    region: "",
    postalCode: "",
    street: "", // optional
    mapQuery: "Sri Lanka", // whatever you would type into Google Maps
    mapZoom: 7,
  },

  /* ── PROFILES ── leave "" to hide. */
  social: {
    facebook: "https://www.facebook.com/your-page",
    instagram: "https://www.instagram.com/your-handle",
    google: "https://www.google.com/maps/place/your-business",
    tripadvisor: "https://www.tripadvisor.com/your-listing",
  },

  /* ── 1. HERO ── */
  hero: {
    tagline: "Safaris, heritage, hills and the sea. See Sri Lanka with a local.",
    photo: photos.hero as Photo,
    // Upright crop of the same photo for phones. Leave "" to use the main photo.
    mobilePhotoSrc: "/images/bay-palm-mobile.jpg",
    whatsappButton: "Chat on WhatsApp",
    toursButton: "View Tours",
    whatsappMessage: "Hi Zeilanka Tours, I'm planning a trip to Sri Lanka and would like to ask about your tours. My travel dates are: ",
  },

  nav: { about: "About", tours: "Tours", gallery: "Gallery", reviews: "Reviews", contact: "Contact" },

  /* ── 2. ABOUT ── one quoted line per paragraph. */
  about: {
    heading: "Hello, I'm Kaveesh, your guide at Zeilanka Tours",
    photo: photos.guide as Photo,
    bio: [
      "I arrange tours for visitors who want to see Sri Lanka's culture, wildlife, heritage and nature. That can be one safari, a day in Galle, or a whole trip from airport pickup to drop-off.",
      "Message me on WhatsApp with your dates and what you'd like to see, and we'll work out the plan together.",
    ],
    labels: {
      languages: "Languages",
      experience: "Experience",
      years: "years guiding",
      licence: "SLTDA licence",
      areas: "Areas covered",
    },
  },

  /* ── 3. TOURS ── */
  toursSection: {
    heading: "Tours and experiences",
    intro: "Book one, or combine several into a longer trip. Tell me your dates on WhatsApp and I'll send a plan.",
    jumpLabel: "Jump to a tour",
    planLabel: "How the day goes",
    routeLabel: "Route",
    highlightsLabel: "Highlights",
    button: "Enquire on WhatsApp",
    // {tour} and {duration} are filled in for each tour.
    whatsappMessage: "Hi Zeilanka Tours, I'm interested in: {tour} ({duration}). My travel dates are: ",
  },
  // Durations, stops and plans are suggestions. Check each one before going live.
  tours: [
    {
      id: "galle-fort",
      title: "Galle Fort Heritage Tour",
      duration: "Half day",
      summary: "Historic architecture and colonial heritage inside the walls of Galle Fort, a UNESCO World Heritage site.",
      route: ["Old Gate", "Dutch Church", "Lighthouse", "Flag Rock"],
      highlights: ["Walk the ramparts above the sea", "Dutch, Portuguese and British buildings", "The lighthouse and its palm trees", "Cafés and craft shops in the old lanes"],
      plan: ["Pickup from your hotel", "Guided walk through the old streets and churches", "Time for a drink or some shopping", "Finish on the ramparts, at sunset if timing allows"],
      photo: photos.galle,
    },
    {
      id: "udawalawe-safari",
      title: "Udawalawe Safari",
      duration: "Half day",
      summary: "A jeep safari through open grassland, known for its wild elephants.",
      route: ["Park entrance", "Grasslands", "Reservoir"],
      highlights: ["Wild elephants, often in family groups", "Open country with long views", "Water buffalo, crocodiles and deer", "Birdlife around the reservoir"],
      plan: ["Early morning or afternoon start", "Meet the jeep at the park", "Safari through the grassland to the reservoir", "Return to your hotel or continue your trip"],
      photo: photos.udawalawe,
    },
    {
      id: "yala-safari",
      title: "Yala Safari",
      duration: "Half or full day",
      summary: "Sri Lanka's best-known park for leopards. Sightings are never guaranteed, but this is a fine place to try.",
      route: ["Park entrance", "Forest tracks", "Lagoons", "Coast"],
      highlights: ["A chance to spot a leopard", "Elephants, sloth bears and crocodiles", "Rock outcrops, lagoons and coast", "Ask about dates: parts of the park close each year"],
      plan: ["Set off before dawn", "Enter the park as the gates open", "Follow the forest tracks and waterholes", "Breakfast or lunch stop, then return"],
      photo: photos.yala,
    },
    {
      id: "colombo-city-tour",
      title: "Colombo City Tour",
      duration: "Half or full day",
      summary: "The capital's cultural, historical and modern sides in one easy day.",
      route: ["Fort", "Pettah", "Gangaramaya", "Galle Face"],
      highlights: ["Colonial buildings in the Fort district", "Pettah's busy market streets", "Gangaramaya Temple", "Lotus Tower and Galle Face Green"],
      plan: ["Pickup from your hotel or the port", "Fort and Pettah while it is cooler", "Temple visit and lunch", "Modern Colombo, ending by the sea"],
      photo: photos.colombo,
    },
    {
      id: "ella",
      title: "Ella Tour",
      duration: "1 to 2 days",
      summary: "Mountains, waterfalls and the hill country's most photographed bridge.",
      route: ["Ravana Falls", "Ella", "Nine Arch Bridge", "Little Adam's Peak"],
      highlights: ["The Nine Arch Bridge", "Walk up Little Adam's Peak", "Ravana Falls", "Tea country views"],
      plan: ["Drive up into the hills", "Stop at Ravana Falls", "Visit the bridge, ideally as a train crosses", "Walk Little Adam's Peak in soft light"],
      photo: photos.littleAdamsPeak,
    },
    {
      id: "tea-plantation",
      title: "Tea Plantation & Factory Visit",
      duration: "Half day",
      summary: "Walk through a working tea estate, see how the leaf becomes tea, then taste the difference for yourself.",
      route: ["Tea estate", "Tea factory", "Tasting room"],
      highlights: ["Walk between the rows of tea bushes", "See leaves withered, rolled, dried and sorted", "Taste black, green and white teas side by side", "Buy fresh tea straight from the estate"],
      plan: ["Pickup from your hotel", "Guided walk through the plantation", "Tour of the factory floor", "Tea tasting, then time in the estate shop"],
      photo: photos.teaEstate,
    },
    {
      id: "temple-of-the-tooth",
      title: "Temple of the Tooth, Kandy",
      duration: "Full day",
      summary: "One of the most sacred places in the Buddhist world, beside the lake in Kandy.",
      route: ["Temple of the Tooth", "Kandy Lake", "City viewpoint"],
      highlights: ["Sri Dalada Maligawa, home of the tooth relic", "Drumming and offerings at ceremony times", "A walk by Kandy Lake", "View over the city and hills"],
      plan: ["Drive to Kandy", "Temple visit timed around a ceremony", "Lunch and a walk by the lake", "Viewpoint stop before returning"],
      photo: photos.kandy,
    },
    {
      id: "whale-watching",
      title: "Whale Watching",
      duration: "Half day",
      summary: "A morning at sea off the south coast, looking for blue whales and dolphins.",
      route: ["Mirissa harbour", "Open sea", "Mirissa harbour"],
      highlights: ["Blue whales, the largest animals on Earth", "Dolphins, and sometimes turtles", "Best from about November to April", "Sightings depend on the sea and the season"],
      plan: ["Early start at Mirissa harbour", "Safety briefing and life jackets", "Several hours at sea", "Back on shore, then on to the beach or your hotel"],
      photo: photos.whale,
    },
    {
      id: "pinnawala",
      title: "Pinnawala Elephant Orphanage",
      duration: "Half day",
      summary: "See elephants up close and learn how the orphanage cares for them.",
      route: ["Orphanage", "Feeding area", "River"],
      highlights: ["A large herd in one place", "Learn about elephant conservation", "Watch the herd at the river", "Easy to combine with Kandy"],
      plan: ["Arrive in time for the morning routine", "Walk through the orphanage", "Watch the elephants at the river", "Continue to Kandy or return"],
      photo: photos.pinnawala,
    },
    {
      id: "rekawa-turtles",
      title: "Rekawa Turtle Conservation",
      duration: "Evening",
      summary: "A quiet night visit to a beach where sea turtles come ashore to nest.",
      route: ["Tangalle", "Conservation centre", "Rekawa Beach"],
      highlights: ["Learn how the nests are protected", "A chance to see a turtle nesting", "Small, quiet groups on the beach", "Nesting varies by season, so ask about your dates"],
      plan: ["Evening pickup", "Introduction from the conservation team", "Wait for word from the beach", "Watch from a distance, without flash or bright light"],
      photo: photos.turtle,
    },
    {
      id: "madu-river",
      title: "Madu River Mangrove Tour",
      duration: "2 to 3 hours",
      summary: "A boat ride through mangrove tunnels and past small islands.",
      route: ["Balapitiya", "Mangroves", "Kothduwa Temple", "Cinnamon Island"],
      highlights: ["Glide through mangrove tunnels", "Island temple at Kothduwa", "See how cinnamon is peeled", "Birds, monitors and river life"],
      plan: ["Board the boat at Balapitiya", "Through the mangrove channels", "Stops at the islands", "Back to the jetty"],
      photo: photos.maduRiver,
    },
    {
      id: "kayaking",
      title: "Kayaking",
      duration: "2 to 3 hours",
      summary: "Paddle quiet waters through the mangroves at your own pace, close to the birds and river life.",
      route: ["Launch point", "Mangrove channels", "Open water"],
      highlights: ["Glide into narrow mangrove channels", "Kingfishers, herons and monitor lizards", "No experience needed, with life jackets for everyone", "Calmest in the early morning or late afternoon"],
      plan: ["Pickup from your hotel", "Safety briefing and kayak set-up", "Paddle through the mangroves and out onto open water", "Back to the launch point and return"],
      photo: photos.kayakRiver,
    },
    {
      id: "moonstone-mine",
      title: "Moonstone Mine Visit",
      duration: "1 to 2 hours",
      summary: "See how moonstones are mined by hand, then cut and polished.",
      route: ["Meetiyagoda", "Mine", "Workshop"],
      highlights: ["Traditional hand-dug mine shafts", "Washing and sorting the stones", "Cutting and polishing", "Easy to combine with Madu River"],
      plan: ["Arrive at Meetiyagoda", "See the mine and how it works", "Watch the stones being cut", "Time in the showroom, with no need to buy"],
      photo: photos.moonstone,
    },
    {
      id: "mask-factory",
      title: "Traditional Mask Factory Visit",
      duration: "1 to 2 hours",
      summary: "Meet the carvers keeping Sri Lanka's mask tradition alive, and see masks that are centuries old.",
      route: ["Ambalangoda", "Workshop", "Mask museum"],
      highlights: ["Watch masks being carved from light kaduru wood and hand-painted", "The demons, kings and characters behind each face", "Old masks and drums used in dance and healing rituals", "Easy to combine with Madu River"],
      plan: ["Arrive in Ambalangoda", "See the carving and painting workshop", "Walk through the mask museum", "Browse the finished masks, with no need to buy"],
      photo: photos.masks,
    },
    {
      id: "airport-transfers",
      title: "Airport Pickup & Drop-off",
      duration: "Private transfer",
      summary: "Private transport between the airport and your hotel, anywhere in Sri Lanka.",
      route: ["Airport", "Your hotel"],
      highlights: ["Private car for your group only", "Pickup and drop-off at your door", "Stops along the way if you'd like", "Can be the start of your tour"],
      plan: ["Send your flight number and hotel on WhatsApp", "Get your pickup details before you fly", "Meet at arrivals", "Drive to your hotel"],
      photo: photos.expressway,
      kind: "transfer",
    },
  ] as Tour[],

  /* ── 4. WHY ── icon can be: "badge", "route", "car", "chat". */
  why: {
    heading: "Why travel with Zeilanka Tours",
    points: [
      { icon: "chat", title: "Direct on WhatsApp", text: "Ask questions and plan your trip with me, with no call centre in between." },
      { icon: "route", title: "Planned around you", text: "Pick one experience or combine several to fit your dates." },
      { icon: "car", title: "Airport to airport", text: "Pickup, transfers and drop-off can all be part of the plan." },
      { icon: "badge", title: "Local knowledge", text: "Advice on seasons, timings and what suits your trip." },
    ] as { icon: "badge" | "route" | "car" | "chat"; title: string; text: string }[],
  },

  /* ── 5. GALLERY ── add or remove as many as you like. */
  gallery: {
    heading: "From the road",
    photos: [
      photos.teaHills,
      photos.dambullaCave,
      photos.galleSeaWall,
      photos.turtleHatchlings,
      photos.peacePagoda,
      photos.cavePaintings,
      photos.spiceStall,
      photos.galleBastion,
      photos.dambullaTemple,
      photos.goldenBuddha,
      photos.maskPortrait,
      photos.beachSunset,
      photos.teaTasting,
    ] as Photo[],
    labels: { open: "Open photo", close: "Close", previous: "Previous photo", next: "Next photo" },
  },

  /* ── 6. REVIEWS ── PLACEHOLDERS. Replace with real reviews before going live. */
  reviews: {
    heading: "What travellers say",
    items: [
      { quote: "Placeholder review. Paste a real guest's words here, two or three sentences at most.", name: "Guest name", detail: "Country, month and year" },
      { quote: "Placeholder review. Reviews that mention a place or a moment from the trip work best.", name: "Guest name", detail: "Country, month and year" },
      { quote: "Placeholder review. Copy it exactly as written on Google, TripAdvisor or Facebook.", name: "Guest name", detail: "Country, month and year" },
    ],
    linksIntro: "Read more reviews on",
    // Leave "" to hide a link.
    links: {
      Google: "https://www.google.com/maps/place/your-business",
      TripAdvisor: "https://www.tripadvisor.com/your-listing",
      Facebook: "https://www.facebook.com/your-page/reviews",
    },
  },

  /* ── 7. CONTACT ── */
  contactSection: {
    heading: "Let's plan your trip",
    intro: "Send me your dates, how many of you are coming and what you'd love to see. WhatsApp is quickest.",
    labels: { whatsapp: "WhatsApp", phone: "Phone", email: "Email", base: "Based in", follow: "Follow along", map: "Map showing" },
  },

  /* ── 8. FOOTER ── */
  footer: {
    licenceLabel: "SLTDA licence no.",
    creditsLabel: "Photo credits",
    creditsNote: "Photos have been resized and some cropped.",
  },

  /* ── SMALL PRINT ── read aloud by screen readers. */
  a11y: { skip: "Skip to content", floatingWhatsapp: "Chat on WhatsApp", menu: "Main" },
};
