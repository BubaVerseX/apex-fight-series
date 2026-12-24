/**
 * APEX MMA Club — single source of truth for all real gym info.
 *
 * Everything factual about the gym (name, address, phones, socials,
 * disciplines, coaches, fighters, gallery photos, prices, hours) lives here
 * and is read by the navbar, footer, home, classes, about, contact pages,
 * SEO metadata and JSON-LD. UI wording (button labels, headings) stays in
 * lib/i18n/translations.ts.
 *
 * Search for "TODO(fill)" to find every value that is still a placeholder.
 */

export type Localized = { en: string; ka: string };

export interface Phone {
  /** Human-readable, shown on the page */
  display: string;
  /** E.164, used for tel: links and JSON-LD */
  tel: string;
}

export type DisciplineIcon =
  | "boxing"
  | "mma"
  | "kickboxing"
  | "muaythai"
  | "wrestling"
  | "jiujitsu"
  | "grappling";

export interface Discipline {
  id: string;
  icon: DisciplineIcon;
  name: Localized;
  description: Localized;
  level: Localized;
}

export interface Coach {
  name: Localized;
  role: Localized;
  bio: Localized;
  /** Path under /public, e.g. "/coaches/fridon.jpg". null = placeholder. */
  photo: string | null;
  disciplines: string[];
}

export interface Fighter {
  name: Localized;
  bio: Localized;
  photo: string | null;
}

export interface GalleryImage {
  /** Path under /public, e.g. "/gallery/01.jpg". null = styled placeholder card. */
  src: string | null;
  alt: Localized;
}

export interface PricingTier {
  name: Localized;
  /** e.g. "₾150" */
  price: string;
  period: Localized;
  features: Localized[];
  featured?: boolean;
}

export interface OpeningHours {
  /** schema.org day names, e.g. ["Monday","Tuesday"] */
  days: string[];
  label: Localized;
  opens: string; // "09:00"
  closes: string; // "22:00"
}

export interface ScheduleEntry {
  disciplineId: string;
  day: Localized;
  time: string; // "19:00–20:30"
}

const address = {
  en: "57 T. Iosebidze St, Saburtalo, Tbilisi, Georgia",
  ka: "თბილისი, საბურთალო, თ. იოსებიძის ქ. N57",
  street: "57 T. Iosebidze St",
  locality: "Tbilisi",
  region: "Saburtalo",
  country: "GE",
} as const;

// Query string Google Maps geocodes reliably for this address.
const mapQuery = "57 Iosebidze St, Saburtalo, Tbilisi, Georgia";

export const siteConfig = {
  name: "APEX MMA Club",
  brand: "APEX Fight Series",
  // Production URL. Change to the custom domain once one is connected.
  url: "https://apex-gold-nine.vercel.app",

  slogans: {
    primary: { en: "APEX — The Road to the Top", ka: "APEX — გზა მწვერვალისკენ!" } as Localized,
    secondary: { en: "Built for the Fight", ka: "შექმნილია ბრძოლისთვის" } as Localized,
  },

  opened: {
    iso: "2026-12-06",
    label: { en: "Open since December 6, 2026", ka: "ღიაა 2026 წლის 6 დეკემბრიდან" } as Localized,
  },

  address,

  map: {
    embedUrl: `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&hl=en&z=16&output=embed`,
    linkUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`,
  },

  phones: [
    { display: "+995 597 13 96 94", tel: "+995597139694" },
    { display: "+995 574 88 80 95", tel: "+995574888095" },
  ] as Phone[],

  socials: {
    instagram: { handle: "@apex_fightseries", url: "https://www.instagram.com/apex_fightseries/" },
    tiktok: { handle: "@apex_fightseries", url: "https://www.tiktok.com/@apex_fightseries" },
  },

  about: {
    body: {
      en: "APEX is not just a gym. It is a place for people who want to grow, test their limits and reach their goals. We are building an environment where a beginner becomes a professional — and where an experienced fighter finds even more room to grow.",
      ka: "APEX უბრალოდ დარბაზი არ არის. ეს ადგილია მათთვის, ვისაც სურს განვითარება, საკუთარი შესაძლებლობების გამოცდა და მიზნების მიღწევა. ჩვენ ვქმნით გარემოს, სადაც დამწყები პროფესიონალი ხდება, ხოლო გამოცდილ მებრძოლს ზრდისთვის კიდევ უფრო მეტი სივრცე აქვს.",
    } as Localized,
    values: [
      { en: "Discipline", ka: "დისციპლინა" },
      { en: "Hard Work", ka: "შრომა" },
      { en: "Respect", ka: "პატივისცემა" },
      { en: "Winning", ka: "გამარჯვება" },
    ] as Localized[],
  },

  disciplines: [
    {
      id: "boxing",
      icon: "boxing",
      name: { en: "Boxing", ka: "ბოქსი" },
      description: {
        en: "Footwork, head movement, combinations and hard pad work. Group and individual sessions with a certified coach.",
        ka: "ფეხის მუშაობა, თავის მოძრაობა, კომბინაციები და ინტენსიური ვარჯიში ლაპებზე. ჯგუფური და ინდივიდუალური ვარჯიში სერტიფიცირებულ მწვრთნელთან.",
      },
      level: { en: "All levels", ka: "ყველა დონე" },
    },
    {
      id: "mma",
      icon: "mma",
      name: { en: "MMA", ka: "MMA" },
      description: {
        en: "Striking, wrestling and ground fighting combined into one complete system — everything a modern fighter needs.",
        ka: "დარტყმითი ტექნიკა, ჭიდაობა და პარტერი ერთ სრულ სისტემაში — ყველაფერი, რაც თანამედროვე მებრძოლს სჭირდება.",
      },
      level: { en: "All levels", ka: "ყველა დონე" },
    },
    {
      id: "kickboxing",
      icon: "kickboxing",
      name: { en: "Kickboxing", ka: "კიკბოქსინგი" },
      description: {
        en: "Punches and kicks in fast, powerful combinations. Builds conditioning, coordination and confidence.",
        ka: "მუშტი და წიხლი სწრაფ, ძლიერ კომბინაციებში. ავითარებს გამძლეობას, კოორდინაციასა და თავდაჯერებულობას.",
      },
      level: { en: "All levels", ka: "ყველა დონე" },
    },
    {
      id: "muaythai",
      icon: "muaythai",
      name: { en: "Muay Thai", ka: "მუაი ტაი" },
      description: {
        en: "The art of eight limbs — punches, kicks, elbows, knees and the clinch.",
        ka: "რვა კიდურის ხელოვნება — მუშტები, წიხლები, იდაყვები, მუხლები და კლინჩი.",
      },
      level: { en: "All levels", ka: "ყველა დონე" },
    },
    {
      id: "freestyle-wrestling",
      icon: "wrestling",
      name: { en: "Freestyle Wrestling", ka: "თავისუფალი ჭიდაობა" },
      description: {
        en: "Takedowns, control and explosive strength — the foundation of every grappler and a proud Georgian tradition.",
        ka: "ჩაგდებები, კონტროლი და ფეთქებადი ძალა — ყოველი მოჭიდავის საფუძველი და ქართული ტრადიცია.",
      },
      level: { en: "All levels", ka: "ყველა დონე" },
    },
    {
      id: "jiu-jitsu",
      icon: "jiujitsu",
      name: { en: "Jiu-Jitsu", ka: "ჯიუ-ჯიცუ" },
      description: {
        en: "Ground control, positions and submissions. Technique and leverage beat size and strength.",
        ka: "პარტერში კონტროლი, პოზიციები და მტკივნეული ილეთები. ტექნიკა და ბერკეტი ზომასა და ძალას ჯობნის.",
      },
      level: { en: "All levels", ka: "ყველა დონე" },
    },
    {
      id: "grappling",
      icon: "grappling",
      name: { en: "Grappling", ka: "გრეპლინგი" },
      description: {
        en: "No-gi grappling: takedowns, scrambles and submissions — fast, technical and demanding.",
        ka: "ჭიდაობა კიმონოს გარეშე: ჩაგდებები, ბრძოლა პოზიციისთვის და მტკივნეული ილეთები — სწრაფი, ტექნიკური და მომთხოვნი.",
      },
      level: { en: "All levels", ka: "ყველა დონე" },
    },
  ] as Discipline[],

  coaches: [
    {
      name: { en: "Fridon Gasviani", ka: "ფრიდონ გასვიანი" },
      role: { en: "Boxing Coach", ka: "ბოქსის მწვრთნელი" },
      bio: {
        en: "Experienced, certified boxing coach. Runs group and individual training.",
        ka: "გამოცდილი, სერტიფიცირებული ბოქსის მწვრთნელი. ატარებს ჯგუფურ და ინდივიდუალურ ვარჯიშებს.",
      },
      photo: null, // TODO(fill): e.g. "/coaches/fridon-gasviani.jpg"
      disciplines: ["boxing"],
    },
  ] as Coach[],

  // TODO(fill): number of "Coach coming soon" slots shown after the real
  // coaches. Lower it as real coaches are added above.
  coachPlaceholderSlots: 3,

  fighters: [
    {
      name: { en: "Konstantine “Kote” Chkadua", ka: "კონსტანტინე „კოტე“ ჭკადუა" },
      bio: {
        en: "APEX fighter competing in GAMA tournaments.",
        ka: "APEX-ის მებრძოლი, გამოდის GAMA-ს ტურნირებზე.",
      },
      photo: null, // TODO(fill)
    },
  ] as Fighter[],

  /**
   * Gallery ring on the home page. Drop photos into /public/gallery/ and set
   * `src` (e.g. "/gallery/01.jpg"). Entries with src: null render as
   * branded placeholder cards. Desktop shows up to 14 cards, mobile up to 9.
   */
  gallery: Array.from({ length: 14 }, (_, i) => ({
    src: null, // TODO(fill): real photo path
    alt: { en: `APEX MMA Club — photo ${i + 1}`, ka: `APEX MMA Club — ფოტო ${i + 1}` },
  })) as GalleryImage[],

  // ---------------------------------------------------------------------
  // Still unknown — fill these in later. While null/empty the site shows a
  // "call us for details" message instead of made-up values.
  // ---------------------------------------------------------------------

  /** TODO(fill): membership prices. Example tier:
   *  { name: { en: "Monthly", ka: "ყოველთვიური" }, price: "₾150",
   *    period: { en: "per month", ka: "თვეში" },
   *    features: [{ en: "Unlimited classes", ka: "შეუზღუდავი ვარჯიში" }], featured: true } */
  pricing: null as PricingTier[] | null,

  /** TODO(fill): opening hours, e.g.
   *  [{ days: ["Monday","Tuesday","Wednesday","Thursday","Friday"],
   *     label: { en: "Mon–Fri", ka: "ორშ–პარ" }, opens: "09:00", closes: "22:00" }] */
  openingHours: null as OpeningHours[] | null,

  /** TODO(fill): weekly class schedule. */
  schedule: null as ScheduleEntry[] | null,

  /** TODO(fill): public email address, e.g. "info@apex.ge" */
  email: null as string | null,
};

export type SiteConfig = typeof siteConfig;

/** Pick the right language from a Localized value. */
export function loc(value: Localized, lang: "en" | "ka"): string {
  return value[lang];
}
