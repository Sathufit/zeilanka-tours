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

import type { Place } from "@/lib/sri-lanka";

export type Locale = "en" | "ru";

export type Photo = {
  src: string;
  alt: string;
  position?: string; // which part to keep when the photo is cropped, e.g. "50% 20%" (left-right, top-bottom)
  credit?: { by: string; license: string; licenseUrl: string; source: string };
};

export type Category = "city" | "wildlife" | "nature" | "culture" | "round" | "transfer";

export type Tour = {
  id: string; // used in the page link, e.g. #cultural-triangle. Lowercase, no spaces.
  category: Category;
  featured?: boolean; // round tours only: shown large, with the map
  mapStops?: Place[]; // round tours only: the route drawn on the map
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
export const photos = {
  hero: {
    src: "/images/galle-fort.jpg",
    alt: "Galle Fort's old sea wall in golden evening light, with the white mosque and lighthouse beyond",
  },
  guide: {
    src: "/images/guide.jpg",
    alt: "Your guide smiling in front of a golden painting of rows of Buddha figures",
    position: "50% 30%",
  },
  guideDambulla: {
    src: "/images/guide-dambulla.jpg",
    alt: "Your guide by the lotus pond at the Dambulla cave temple, under the overhanging rock",
  },
  guideGallery: {
    src: "/images/guide-gallery.jpg",
    alt: "Your guide in a Galle art gallery beside an old carved wooden figure",
    position: "50% 30%",
  },
  galle: { src: "/images/galle-lighthouse.jpg", alt: "The white lighthouse and palm trees on the ramparts of Galle Fort", position: "50% 12%" },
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
  jungleBeach: { src: "/images/jungle-beach.jpg", alt: "Palm tree over the clear blue water of Jungle Beach near Galle, with a small boat moored below" },
  handicraft: { src: "/images/handicraft.jpg", alt: "Carved and painted traditional figures in festival costume at a handicraft workshop" },
  sinharaja: {
    src: "/images/sinharaja.jpg",
    alt: "A clear stream winding over rocks through the Sinharaja rainforest",
    credit: { by: "A.Savin", ...FAL, source: commons("SL_Sinharaja_Forest_asv2020-01_img08.jpg") },
  },
  magpie: {
    src: "/images/blue-magpie.jpg",
    alt: "Sri Lanka blue magpie perched on a branch",
    credit: { by: "Javith Dulnita", ...CC0, source: commons("Sri_lanka_blue_magpie.jpg") },
  },
  sigiriya: {
    src: "/images/sigiriya.jpg",
    alt: "Looking down from the air on the palace ruins on top of Sigiriya rock, ringed by forest",
    credit: { by: "dronepicr", ...CC_BY_2, source: commons("Sigiriya_Luftbild_(29781064900).jpg") },
  },
  polonnaruwa: {
    src: "/images/polonnaruwa.jpg",
    alt: "The reclining Buddha carved into granite at Gal Vihara, Polonnaruwa",
    credit: { by: "Philip Nalangan", ...CC_BY, source: commons("Gal_Vihara_Polonnaruwa_1.jpg") },
  },
} satisfies Record<string, Photo>;

export const site = {
  /* ── YOUR WEBSITE ADDRESS ── no slash at the end. Used for Google, Yandex and sharing.
     Shared by every language (the Russian page lives at this address + /ru). */
  url: "https://zeilankatours.com",

  /* ── LANGUAGE ── set once per language file. */
  locale: "en" as Locale,
  path: "/", // where this language lives on the site
  ogLocale: "en_US",
  languageSwitch: { href: "/ru", hrefLang: "ru", label: "Русский", short: "RU" },

  /* ── SEARCH & SOCIAL SHARING ──
     title: under 60 characters, the words tourists type first.
     description: under 160 characters, the reason to click. */
  seo: {
    title: "Sri Lanka Private Tours & Round Tours | Zeilanka Tours",
    description:
      "Private Sri Lanka tours with a licensed local guide: Galle, Yala safaris, Sigiriya, Kandy, Ella, tea estates and 7 to 10 day round tours. Book on WhatsApp.",
    keywords: [
      "Sri Lanka private tours",
      "Sri Lanka tour guide",
      "Sri Lanka round tour",
      "Galle city tour",
      "Yala safari",
      "Udawalawe safari",
      "Sigiriya Dambulla tour",
      "Kandy Ella tour",
      "Sri Lanka tea plantation tour",
      "whale watching Mirissa",
      "Sri Lanka airport transfer",
    ],
    businessName: "Zeilanka Tours",
    shareImage: photos.hero as Photo, // cropped to 1200x630 automatically
  },

  /* ── THE GUIDE ── */
  guide: {
    name: "Kaveesh",
    jobTitle: "SLTDA-licensed Tourist Guide Lecturer",
    licenceNumber: "", // your SLTDA licence number; "" hides it
    yearsOfExperience: 0, // 0 hides it
    languages: ["English", "Russian", "Sinhala"],
    areasCovered: ["Galle and the south coast", "Yala", "Udawalawe", "Colombo", "Kandy", "Ella"],
  },

  /* ── CONTACT ── write numbers with the country code; links are built from them. */
  contact: {
    whatsapp: "+94 70 211 4762",
    phone: "+94 70 211 4762",
    email: "zeilankatours@gmail.com", // "" hides it
    telegram: "", // Telegram username without @, e.g. "zeilankatours"; "" hides it
    town: "", // your base town, once decided
    region: "",
    postalCode: "",
    street: "", // optional
    mapQuery: "Sri Lanka", // whatever you would type into Google Maps
    mapZoom: 7,
  },

  /* ── PROFILES ── leave "" to hide. */
  social: {
    facebook: "",
    instagram: "",
    google: "", // your Google Business Profile link
    tripadvisor: "",
  },

  /* ── 1. HERO ── */
  hero: {
    eyebrow: "Private tours across Sri Lanka",
    tagline: "Safaris, rainforest, ancient cities, tea hills and the sea. See Sri Lanka with a local.",
    // The numbers are counted from the tours below.
    stats: { experiences: "experiences", rounds: "round tours", transfers: "Airport to airport" },
    scrollLabel: "Scroll to explore",
    photo: photos.hero as Photo,
    // Upright crop of the same photo for phones. Leave "" to use the main photo.
    mobilePhotoSrc: "/images/galle-fort-mobile.jpg",
    whatsappButton: "Chat on WhatsApp",
    toursButton: "Explore tours",
    whatsappMessage: "Hi Zeilanka Tours, I'm planning a trip to Sri Lanka and would like to ask about your tours. My travel dates are: ",
  },

  /* ── WHERE WE PICK UP ── shown under Contact and in the FAQ, and told to Google. */
  pickupAreas: ["Galle", "Unawatuna", "Hikkaduwa", "Mirissa", "Weligama", "Bentota", "Colombo", "Negombo"],

  /* ── The band of place names that scrolls under the hero. ── */
  marquee: ["Galle", "Yala", "Sigiriya", "Ella", "Kandy", "Sinharaja", "Udawalawe", "Mirissa", "Polonnaruwa", "Nuwara Eliya", "Dambulla", "Madu River", "Colombo", "Ambalangoda"],

  nav: { about: "About", tours: "Experiences", "round-tours": "Round tours", gallery: "Gallery", reviews: "Reviews", faq: "FAQ", contact: "Contact" } as Record<string, string>,

  /* ── 2. ABOUT ── one quoted line per paragraph. */
  about: {
    heading: "A Journey Through People, Nature and the Heritage of Sri Lanka",
    greeting: "Ayubowan! Welcome to Sri Lanka.",
    photo: photos.guide as Photo,
    // A second, smaller photo overlapping the first. Delete these two lines to hide it.
    insetPhoto: photos.guideDambulla as Photo,
    insetCaption: "On tour at the Dambulla cave temple",
    bio: [
      "I am a Sri Lankan with a deep passion for my country's cultural heritage, natural environment and traditional way of life. My professional journey began in the plantation industry as a Trainee Planter, eventually progressing to the position of Manager.",
      "Throughout my career, I gained extensive experience in the cultivation and processing of Ceylon tea, rubber, cinnamon, cardamom, cloves and other plantation crops. Working across different regions brought me close to Sinhala, Tamil and Muslim communities and their traditions, and gave me a strong appreciation for Sri Lanka's natural environment and agricultural heritage.",
      "My involvement in reforestation and Rainforest Alliance sustainability programmes further strengthened my connection with nature. These experiences, together with my interactions with international visitors, inspired me to share the authentic Sri Lanka with travellers from around the world.",
      "Today, as an SLTDA-licensed Tourist Guide Lecturer, I bring together my professional experience, local knowledge and passion for people, culture and nature to offer meaningful and authentic travel experiences.",
    ],
    // Shown as a highlighted closing line.
    ambition: "My ambition is to take travellers beyond the ordinary tourist attractions and introduce them to the real Sri Lanka: its people, heritage, traditions, nature and untold stories.",
    labels: {
      languages: "Languages",
      experience: "Experience",
      years: "years guiding",
      licence: "SLTDA licence",
      areas: "Areas covered",
    },
  },

  /* ── 3. EXPERIENCES & ROUND TOURS ──
     category decides where a tour appears:
       "city", "wildlife", "nature", "culture" → Experiences, under that filter
       "round" → Round tours (featured: true shows it large, with its map)
       "transfer" → the airport transfer strip
     mapStops: places drawn on the round-tour map, in order. Choose from the names in lib/sri-lanka.ts. */
  toursSection: {
    eyebrow: "Day tours & experiences",
    heading: "Pick your Sri Lanka",
    intro: "Book one, or combine several into a longer trip. Tell us your dates on WhatsApp and we'll send a plan.",
    filterLabel: "Show experiences",
    categories: [
      { id: "all", label: "All" },
      { id: "city", label: "City tours" },
      { id: "wildlife", label: "Safari & wildlife" },
      { id: "nature", label: "Nature & adventure" },
      { id: "culture", label: "Culture & craft" },
    ] as { id: "all" | Category; label: string }[],
    planLabel: "Highlights & how the day goes",
    routeLabel: "Route",
    highlightsLabel: "Highlights",
    button: "Enquire",
    // {tour} and {duration} are filled in for each tour.
    whatsappMessage: "Hi Zeilanka Tours, I'm interested in: {tour} ({duration}). My travel dates are: ",
  },
  roundToursSection: {
    eyebrow: "Round tours",
    heading: "The whole island, one journey",
    intro: "Private, multi-stop tours with your own driver-guide. Every route can be stretched, shortened or reshaped around your dates.",
    planLabel: "Day by day",
    mapLabel: "Map of Sri Lanka showing the route through",
    stopsLabel: "Stops",
    moreHeading: "Shorter trips into the hills",
  },
  // Names on the round-tour maps. Empty in English: the map uses the names in lib/sri-lanka.ts.
  placeNames: {} as Partial<Record<Place, string>>,
  countryName: "Sri Lanka",
  transferSection: {
    heading: "Airport pickup & drop-off",
    text: "Private transfers between the airport and any hotel on the island, with stops along the way if you'd like.",
  },
  // Durations, stops and plans are suggestions. Check each one before going live.
  tours: [
    /* ── City tours ── */
    {
      id: "colombo-city-tour",
      category: "city",
      title: "Colombo City Tour",
      duration: "Half or full day",
      summary: "The capital's cultural, historical and modern sides in one easy day.",
      route: ["Fort", "Pettah", "Gangaramaya", "Galle Face"],
      highlights: ["Colonial buildings in the Fort district", "Pettah's busy market streets", "Gangaramaya Temple", "Lotus Tower and Galle Face Green"],
      plan: ["Pickup from your hotel or the port", "Fort and Pettah while it is cooler", "Temple visit and lunch", "Modern Colombo, ending by the sea"],
      photo: photos.colombo,
    },
    {
      id: "galle-city-tour",
      category: "city",
      title: "Galle City Tour",
      duration: "Half day",
      summary: "Historic architecture and colonial heritage inside the walls of Galle Fort, a UNESCO World Heritage site.",
      route: ["Old Gate", "Dutch Church", "Lighthouse", "Flag Rock"],
      highlights: ["Walk the ramparts above the sea", "Dutch, Portuguese and British buildings", "The lighthouse and its palm trees", "Cafés and craft shops in the old lanes"],
      plan: ["Pickup from your hotel", "Guided walk through the old streets and churches", "Time for a drink or some shopping", "Finish on the ramparts, at sunset if timing allows"],
      photo: photos.galle,
    },

    /* ── Safari & wildlife ── */
    {
      id: "udawalawe-safari",
      category: "wildlife",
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
      category: "wildlife",
      title: "Yala Safari",
      duration: "Half or full day",
      summary: "Sri Lanka's best-known park for leopards. Sightings are never guaranteed, but this is a fine place to try.",
      route: ["Park entrance", "Forest tracks", "Lagoons", "Coast"],
      highlights: ["A chance to spot a leopard", "Elephants, sloth bears and crocodiles", "Rock outcrops, lagoons and coast", "Ask about dates: parts of the park close each year"],
      plan: ["Set off before dawn", "Enter the park as the gates open", "Follow the forest tracks and waterholes", "Breakfast or lunch stop, then return"],
      photo: photos.yala,
    },
    {
      id: "bird-watching",
      category: "wildlife",
      title: "Bird Watching with an Ornithologist",
      duration: "Half or full day",
      summary: "Go out with a specialist bird guide to find some of the more than 30 birds that live nowhere but Sri Lanka.",
      route: ["Meet your ornithologist", "Forest edge", "Wetlands"],
      highlights: ["Led by an expert ornithologist", "Endemics like the Sri Lanka blue magpie", "Planned around the birds you most want to see", "A checklist of everything you spotted"],
      plan: ["Early start, when birds are most active", "Walk the forest edge with your ornithologist", "Wetland stop for waterbirds", "Breakfast or lunch and a look back at the day's list"],
      photo: photos.magpie,
    },
    {
      id: "turtle-conservation",
      category: "wildlife",
      title: "Sea Turtle Conservation",
      duration: "1 to 2 hours",
      summary: "Visit a hatchery that protects turtle eggs from the beach and returns the hatchlings to the sea.",
      route: ["Hatchery", "Hatchling tanks", "Beach"],
      highlights: ["See baby turtles up close", "Learn how the eggs are collected and protected", "Meet turtles cared for after injury", "Evening hatchling releases, in season"],
      plan: ["Arrive at the hatchery", "Walk through the nests and tanks with the team", "Learn about the five species that nest here", "Watch a release at dusk if the timing is right"],
      photo: photos.turtle,
    },

    /* ── Nature & adventure ── */
    {
      id: "sinharaja-hike",
      category: "nature",
      title: "Sinharaja Rainforest Hike",
      duration: "Full day",
      summary: "Walk into Sri Lanka's last great lowland rainforest, a UNESCO World Heritage site full of life found nowhere else.",
      route: ["Kudawa entrance", "Rainforest trails", "Streams"],
      highlights: ["Trails with a local forest tracker", "Endemic birds, lizards, frogs and butterflies", "Giant trees, streams and waterfalls", "Leech socks provided in the wet season"],
      plan: ["Early pickup", "Meet your forest tracker at the entrance", "Three to five hours on the trails", "Lunch near the forest, then return"],
      photo: photos.sinharaja,
    },
    {
      id: "water-adventures",
      category: "nature",
      title: "Kayaking, Scuba Diving & Snorkelling",
      duration: "2 hours to a full day",
      summary: "Paddle quiet mangroves, snorkel over coral or take your first dive on the south coast.",
      route: ["Mangroves", "Reef", "Dive site"],
      highlights: ["Kayak through narrow mangrove channels", "Snorkel with reef fish and, often, turtles", "Try-dives and certified dives with licensed dive centres", "Calmest seas from about November to April"],
      plan: ["Pickup from your hotel", "Safety briefing and kit", "Time on or under the water", "Rinse off, then back to your hotel"],
      photo: photos.jungleBeach,
    },
    {
      id: "whale-watching",
      category: "nature",
      title: "Whale Watching",
      duration: "Half day",
      summary: "A morning at sea off the south coast, looking for blue whales and dolphins.",
      route: ["Mirissa harbour", "Open sea", "Mirissa harbour"],
      highlights: ["Blue whales, the largest animals on Earth", "Dolphins, and sometimes turtles", "Best from about November to April", "Sightings depend on the sea and the season"],
      plan: ["Early start at Mirissa harbour", "Safety briefing and life jackets", "Several hours at sea", "Back on shore, then on to the beach or your hotel"],
      photo: photos.whale,
    },
    {
      id: "madu-river",
      category: "nature",
      title: "Madu River Expedition",
      duration: "2 to 3 hours",
      summary: "A boat ride through mangrove tunnels and past small islands.",
      route: ["Balapitiya", "Mangroves", "Kothduwa Temple", "Cinnamon Island"],
      highlights: ["Glide through mangrove tunnels", "Island temple at Kothduwa", "See how cinnamon is peeled", "Birds, monitors and river life"],
      plan: ["Board the boat at Balapitiya", "Through the mangrove channels", "Stops at the islands", "Back to the jetty"],
      photo: photos.maduRiver,
    },

    /* ── Culture & craft ── */
    {
      id: "mask-factory",
      category: "culture",
      title: "Traditional Mask Factory",
      duration: "1 to 2 hours",
      summary: "Meet the carvers keeping Sri Lanka's mask tradition alive, and see masks that are centuries old.",
      route: ["Ambalangoda", "Workshop", "Mask museum"],
      highlights: ["Watch masks being carved from light kaduru wood and hand-painted", "The demons, kings and characters behind each face", "Old masks and drums used in dance and healing rituals", "Easy to combine with Madu River"],
      plan: ["Arrive in Ambalangoda", "See the carving and painting workshop", "Walk through the mask museum", "Browse the finished masks, with no need to buy"],
      photo: photos.masks,
    },
    {
      id: "handicraft-factory",
      category: "culture",
      title: "Traditional Handicraft Factory",
      duration: "1 to 2 hours",
      summary: "See woodcarving, lacquer work, batik and other crafts still made by hand the old way.",
      route: ["Workshop", "Artisans", "Showroom"],
      highlights: ["Woodcarving, lacquer work and batik", "Meet the artisans and try a few techniques", "Crafts made for festivals and temple processions", "Browse the showroom, with no need to buy"],
      plan: ["Arrive at the workshop", "Watch the artisans at work", "Learn how each craft is made and used", "Time in the showroom"],
      photo: photos.handicraft,
    },
    {
      id: "tea-plantation",
      category: "culture",
      title: "Tea Plantation & Factory Visit",
      duration: "Half day",
      summary: "Walk through a working tea estate, see how the leaf becomes tea, then taste the difference for yourself.",
      route: ["Tea estate", "Tea factory", "Tasting room"],
      highlights: ["Walk between the rows of tea bushes", "See leaves withered, rolled, dried and sorted", "Taste black, green and white teas side by side", "Buy fresh tea straight from the estate"],
      plan: ["Pickup from your hotel", "Guided walk through the plantation", "Tour of the factory floor", "Tea tasting, then time in the estate shop"],
      photo: photos.teaEstate,
    },

    /* ── Round tours ── */
    {
      id: "grand-round-tour",
      category: "round",
      featured: true,
      title: "Grand Sri Lanka Round Tour",
      duration: "10 days",
      summary: "The full circle: ancient cities, the Temple of the Tooth, tea country, the hill train and the south coast.",
      route: ["Negombo", "Sigiriya", "Dambulla", "Polonnaruwa", "Kandy", "Nuwara Eliya", "Ella", "Galle"],
      mapStops: ["Negombo", "Sigiriya", "Dambulla", "Polonnaruwa", "Kandy", "Nuwara Eliya", "Ella", "Galle"],
      highlights: ["Three UNESCO sites: Sigiriya, Polonnaruwa and Dambulla", "The Temple of the Tooth in Kandy", "Tea country and the train to Ella", "End on the beach at Galle"],
      plan: [
        "Day 1: Airport pickup, relax by the sea in Negombo",
        "Day 2: Drive to Sigiriya, village life in the afternoon",
        "Day 3: Climb Sigiriya rock at sunrise, then the Dambulla cave temple",
        "Day 4: The ancient city of Polonnaruwa by bike or car",
        "Day 5: Spice garden on the way to Kandy, evening at the Temple of the Tooth",
        "Day 6: Tea estate and factory, on to Nuwara Eliya",
        "Day 7: The hill train to Ella",
        "Day 8: Nine Arch Bridge and Little Adam's Peak",
        "Day 9: Down to the south coast and Galle Fort",
        "Day 10: Beach morning, then the airport",
      ],
      photo: photos.polonnaruwa,
    },
    {
      id: "hill-country-round-tour",
      category: "round",
      featured: true,
      title: "Heritage & Hill Country Round Tour",
      duration: "7 days",
      summary: "The classic loop in a week: Sigiriya and Dambulla, Kandy, the misty tea hills and the coast at Galle.",
      route: ["Sigiriya", "Dambulla", "Kandy", "Nuwara Eliya", "Ella", "Galle"],
      mapStops: ["Sigiriya", "Dambulla", "Kandy", "Nuwara Eliya", "Ella", "Galle"],
      highlights: ["Sunrise on Sigiriya rock", "Painted caves of Dambulla", "Tea country and the hill train", "Galle Fort at sunset"],
      plan: [
        "Day 1: Airport pickup, drive to Sigiriya",
        "Day 2: Sigiriya rock and the Dambulla cave temple",
        "Day 3: On to Kandy and the Temple of the Tooth",
        "Day 4: Tea estate and Nuwara Eliya",
        "Day 5: The hill train to Ella",
        "Day 6: Down to the south coast and Galle",
        "Day 7: Galle Fort, then the airport",
      ],
      photo: photos.sigiriya,
    },
    {
      id: "ella",
      category: "round",
      title: "Ella Tour",
      duration: "1 to 2 days",
      summary: "Mountains, waterfalls and the hill country's most photographed bridge.",
      route: ["Ravana Falls", "Ella", "Nine Arch Bridge", "Little Adam's Peak"],
      mapStops: ["Ella"],
      highlights: ["The Nine Arch Bridge", "Walk up Little Adam's Peak", "Ravana Falls", "Tea country views"],
      plan: ["Drive up into the hills", "Stop at Ravana Falls", "Visit the bridge, ideally as a train crosses", "Walk Little Adam's Peak in soft light"],
      photo: photos.littleAdamsPeak,
    },
    {
      id: "temple-of-the-tooth",
      category: "round",
      title: "Kandy & the Temple of the Tooth",
      duration: "Full day",
      summary: "One of the most sacred places in the Buddhist world, beside the lake in Kandy.",
      route: ["Temple of the Tooth", "Kandy Lake", "City viewpoint"],
      mapStops: ["Kandy"],
      highlights: ["Sri Dalada Maligawa, home of the tooth relic", "Drumming and offerings at ceremony times", "A walk by Kandy Lake", "View over the city and hills"],
      plan: ["Drive to Kandy", "Temple visit timed around a ceremony", "Lunch and a walk by the lake", "Viewpoint stop before returning"],
      photo: photos.kandy,
    },
    {
      id: "pinnawala",
      category: "round",
      title: "Pinnawala Elephant Orphanage",
      duration: "Full day",
      summary: "See elephants up close and learn how the orphanage cares for them.",
      route: ["Orphanage", "Feeding area", "River"],
      mapStops: ["Pinnawala"],
      highlights: ["A large herd in one place", "Learn about elephant conservation", "Watch the herd at the river", "Easy to combine with Kandy"],
      plan: ["Arrive in time for the morning routine", "Walk through the orphanage", "Watch the elephants at the river", "Continue to Kandy or return"],
      photo: photos.pinnawala,
    },

    /* ── Transfers ── */
    {
      id: "airport-transfers",
      category: "transfer",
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
      { icon: "badge", title: "A planter's insight", text: "Years managing tea, rubber and spice estates mean stories most visitors never hear." },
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
      photos.guideGallery,
      photos.teaTasting,
    ] as Photo[],
    labels: { open: "Open photo", close: "Close", previous: "Previous photo", next: "Next photo" },
  },

  /* ── 6. REVIEWS ── the section (and its menu link) stays hidden until there is at least one.
     Copy real reviews word for word from Google, TripAdvisor or Facebook, e.g.
     { quote: "Our day in Galle was the highlight of the trip.", name: "Anna", detail: "Germany, March 2027" }, */
  reviews: {
    heading: "What travellers say",
    items: [] as { quote: string; name: string; detail: string }[],
    linksIntro: "Read more reviews on",
    // Leave "" to hide a link.
    links: {
      Google: "",
      TripAdvisor: "",
      Facebook: "",
    },
  },

  /* ── 7. FAQ ── answers to what travellers search for. Also shown to Google and Yandex. */
  faq: {
    heading: "Good to know",
    items: [
      {
        q: "How do I book a tour?",
        a: "Message us on WhatsApp with your dates, how many of you are travelling and the tours you like. We reply with a plan and a clear price, and confirm everything before your trip.",
      },
      {
        q: "Do you pick up from my hotel?",
        a: "Yes. Every tour starts and ends at your hotel. We regularly pick up in {areas}, and offer private airport transfers to and from anywhere on the island.",
      },
      {
        q: "Are the tours private?",
        a: "Yes. Every tour is private, just you and your group, with your own vehicle. You set the pace, and we can stop wherever you like.",
      },
      {
        q: "Which languages do you guide in?",
        a: "English, Russian and Sinhala. You can message us on WhatsApp in any of them.",
      },
      {
        q: "Can I combine several tours or plan a custom trip?",
        a: "Of course. Join a few day tours together, stretch a round tour or build a trip from scratch. Tell us what you love and we'll shape the route around it.",
      },
      {
        q: "When is the best time to visit Sri Lanka?",
        a: "The south and west coasts and the hill country are driest from December to April, which is also the best season for whale watching off Mirissa. The east coast is at its best from May to September, so there is always somewhere sunny.",
      },
      {
        q: "How much does a tour cost?",
        a: "It depends on the tour, the size of your group and the vehicle you need. Send us your plans on WhatsApp and we'll reply with a clear price, including what is and isn't covered, such as entrance tickets.",
      },
    ],
  },

  /* ── 8. CONTACT ── */
  contactSection: {
    heading: "Let's plan your trip",
    intro: "Send us your dates, how many of you are coming and what you'd love to see. WhatsApp is quickest.",
    labels: {
      whatsapp: "WhatsApp",
      telegram: "Telegram",
      phone: "Phone",
      email: "Email",
      base: "Based in",
      pickup: "Hotel pickup",
      follow: "Follow along",
      map: "Map showing",
    },
  },

  /* ── 9. FOOTER ── */
  footer: {
    licenceLabel: "SLTDA licence no.",
    creditsLabel: "Photo credits",
    creditsNote: "Photos have been resized and some cropped.",
    rights: "Private tours across Sri Lanka.",
  },

  /* ── SMALL PRINT ── read aloud by screen readers. */
  a11y: { skip: "Skip to content", floatingWhatsapp: "Chat on WhatsApp", menu: "Main" },
};

export type Site = typeof site;
