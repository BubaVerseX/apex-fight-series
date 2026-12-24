/**
 * UI wording only (headings, labels, buttons). All facts about the gym —
 * address, phones, disciplines, coaches, prices — live in lib/site-config.ts.
 */
export type Language = "en" | "ka";

export interface Dictionary {
  nav: {
    home: string;
    classes: string;
    pricing: string;
    about: string;
    contact: string;
    joinNow: string;
    call: string;
    toggleMenu: string;
  };
  common: {
    addressLabel: string;
    phoneLabel: string;
    hoursLabel: string;
    hoursUnknown: string;
    openInMaps: string;
    callNow: string;
  };
  home: {
    heroHeadline1: string;
    heroHeadline2: string;
    heroSubheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    disciplinesHeading: string;
    disciplinesSub: string;
    carouselPrev: string;
    carouselNext: string;
    carouselGoTo: (name: string) => string;
    carouselHint: string;
    seeAllClasses: string;
    stats: {
      disciplines: string;
      opened: string;
      location: string;
      locationValue: string;
      levels: string;
      levelsValue: string;
    };
    valuesHeading: string;
    galleryHeading: string;
    gallerySub: string;
    galleryHint: string;
    galleryPlaceholder: string;
    lightboxClose: string;
    lightboxPrev: string;
    lightboxNext: string;
    ctaBottomHeading: string;
    ctaBottomBody: string;
    ctaBottomButton: string;
  };
  classes: {
    pageHeading: string;
    pageIntro: string;
    levelLabel: string;
    scheduleLabel: string;
    scheduleUnknown: string;
    ctaHeading: string;
    ctaBody: string;
  };
  pricing: {
    pageHeading: string;
    pageIntro: string;
    unknownHeading: string;
    unknownBody: string;
    messageInstagram: string;
    choosePlan: string;
  };
  about: {
    pageHeading: string;
    storyHeading: string;
    valuesHeading: string;
    coachesHeading: string;
    coachSoonName: string;
    coachSoonRole: string;
    coachSoonBio: string;
    fightersHeading: string;
    fightersSub: string;
    fighterRole: string;
  };
  contact: {
    pageHeading: string;
    pageIntro: string;
    emailLabel: string;
    instagramLabel: string;
    tiktokLabel: string;
    mapTitle: string;
    directHeading: string;
    directBody: string;
    messageInstagram: string;
  };
  footer: {
    quickLinks: string;
    contactHeading: string;
    followHeading: string;
    rights: string;
  };
}

export const translations: Record<Language, Dictionary> = {
  en: {
    nav: {
      home: "Home",
      classes: "Classes",
      pricing: "Pricing",
      about: "About",
      contact: "Contact",
      joinNow: "Join Now",
      call: "Call APEX",
      toggleMenu: "Toggle menu",
    },
    common: {
      addressLabel: "Address",
      phoneLabel: "Phone",
      hoursLabel: "Opening hours",
      hoursUnknown: "Call us for today's hours",
      openInMaps: "Open in Google Maps",
      callNow: "Call",
    },
    home: {
      heroHeadline1: "THE ROAD",
      heroHeadline2: "TO THE TOP",
      heroSubheadline:
        "APEX MMA Club in Saburtalo, Tbilisi. Boxing, MMA, Kickboxing, Muay Thai, Freestyle Wrestling, Jiu-Jitsu and Grappling — for first-day beginners and competing fighters.",
      ctaPrimary: "View Classes",
      ctaSecondary: "Contact Us",
      disciplinesHeading: "7 DISCIPLINES. ONE FLOOR.",
      disciplinesSub: "Pick a discipline or mix them all. Every level is welcome.",
      carouselPrev: "Previous discipline",
      carouselNext: "Next discipline",
      carouselGoTo: (name) => `Show ${name}`,
      carouselHint: "Drag, swipe or tap a card",
      seeAllClasses: "All Classes",
      stats: {
        disciplines: "Disciplines",
        opened: "Opened",
        location: "Location",
        locationValue: "Saburtalo",
        levels: "Levels",
        levelsValue: "All",
      },
      valuesHeading: "WHAT WE STAND FOR",
      galleryHeading: "INSIDE APEX",
      gallerySub: "The gym, the team, the work.",
      galleryHint: "Drag to spin · tap a photo to open",
      galleryPlaceholder: "Photo",
      lightboxClose: "Close",
      lightboxPrev: "Previous photo",
      lightboxNext: "Next photo",
      ctaBottomHeading: "READY TO START?",
      ctaBottomBody:
        "Your first session is the hardest one. Come to Saburtalo, meet the coaches and find your discipline.",
      ctaBottomButton: "Call to Book",
    },
    classes: {
      pageHeading: "OUR CLASSES",
      pageIntro:
        "Seven disciplines under one roof. Every level is welcome — our coaches will place you at the right pace from day one.",
      levelLabel: "Level",
      scheduleLabel: "Schedule",
      scheduleUnknown: "Call us for the current schedule",
      ctaHeading: "NOT SURE WHERE TO START?",
      ctaBody: "Call us — we'll help you pick the right discipline and the right group.",
    },
    pricing: {
      pageHeading: "MEMBERSHIP",
      pageIntro: "Group classes and individual training at APEX MMA Club.",
      unknownHeading: "Prices on request",
      unknownBody:
        "Call or message us for current membership prices, individual training and your first session.",
      messageInstagram: "Message on Instagram",
      choosePlan: "Contact Us",
    },
    about: {
      pageHeading: "ABOUT APEX",
      storyHeading: "MORE THAN A GYM",
      valuesHeading: "OUR VALUES",
      coachesHeading: "THE COACHES",
      coachSoonName: "Coach coming soon",
      coachSoonRole: "Joining the APEX team",
      coachSoonBio: "New coach profile will be announced here.",
      fightersHeading: "APEX FIGHTERS",
      fightersSub: "The athletes carrying the APEX name into competition.",
      fighterRole: "APEX Fighter",
    },
    contact: {
      pageHeading: "GET IN TOUCH",
      pageIntro:
        "Questions, your first session or individual training — call us, message us or come by the gym in Saburtalo.",
      emailLabel: "Email",
      instagramLabel: "Instagram",
      tiktokLabel: "TikTok",
      mapTitle: "Map: APEX MMA Club, 57 T. Iosebidze St, Tbilisi",
      directHeading: "CALL OR MESSAGE US",
      directBody: "The fastest way to reach us is a call or an Instagram message.",
      messageInstagram: "Message on Instagram",
    },
    footer: {
      quickLinks: "Quick Links",
      contactHeading: "Contact",
      followHeading: "Follow Us",
      rights: "All rights reserved.",
    },
  },
  ka: {
    nav: {
      home: "მთავარი",
      classes: "ვარჯიშები",
      pricing: "ფასები",
      about: "ჩვენ შესახებ",
      contact: "კონტაქტი",
      joinNow: "შემოგვიერთდი",
      call: "დარეკე APEX-ში",
      toggleMenu: "მენიუ",
    },
    common: {
      addressLabel: "მისამართი",
      phoneLabel: "ტელეფონი",
      hoursLabel: "სამუშაო საათები",
      hoursUnknown: "სამუშაო საათების შესახებ დაგვირეკე",
      openInMaps: "გახსენი Google Maps-ზე",
      callNow: "დარეკვა",
    },
    home: {
      heroHeadline1: "გზა",
      heroHeadline2: "მწვერვალისკენ!",
      heroSubheadline:
        "APEX MMA Club საბურთალოზე, თბილისში. ბოქსი, MMA, კიკბოქსინგი, მუაი ტაი, თავისუფალი ჭიდაობა, ჯიუ-ჯიცუ და გრეპლინგი — დამწყებებისთვისაც და მოქმედი მებრძოლებისთვისაც.",
      ctaPrimary: "ვარჯიშების ნახვა",
      ctaSecondary: "დაგვიკავშირდი",
      disciplinesHeading: "7 დისციპლინა. ერთი დარბაზი.",
      disciplinesSub: "აირჩიე ერთი დისციპლინა ან გააერთიანე რამდენიმე. ყველა დონე მისასალმებელია.",
      carouselPrev: "წინა დისციპლინა",
      carouselNext: "შემდეგი დისციპლინა",
      carouselGoTo: (name) => `აჩვენე: ${name}`,
      carouselHint: "გადაათრიე, გადაფურცლე ან შეეხე ბარათს",
      seeAllClasses: "ყველა ვარჯიში",
      stats: {
        disciplines: "დისციპლინა",
        opened: "გაიხსნა",
        location: "ლოკაცია",
        locationValue: "საბურთალო",
        levels: "დონე",
        levelsValue: "ყველა",
      },
      valuesHeading: "ჩვენი პრინციპები",
      galleryHeading: "APEX შიგნიდან",
      gallerySub: "დარბაზი, გუნდი, შრომა.",
      galleryHint: "დაატრიალე · შეეხე ფოტოს გასახსნელად",
      galleryPlaceholder: "ფოტო",
      lightboxClose: "დახურვა",
      lightboxPrev: "წინა ფოტო",
      lightboxNext: "შემდეგი ფოტო",
      ctaBottomHeading: "მზად ხარ დასაწყებად?",
      ctaBottomBody:
        "პირველი ვარჯიში ყველაზე რთულია. მოდი საბურთალოზე, გაიცანი მწვრთნელები და იპოვე შენი დისციპლინა.",
      ctaBottomButton: "დარეკე და ჩაეწერე",
    },
    classes: {
      pageHeading: "ჩვენი ვარჯიშები",
      pageIntro:
        "შვიდი დისციპლინა ერთ სივრცეში. ყველა დონე მისასალმებელია — მწვრთნელები პირველივე დღიდან შენთვის სწორ ტემპს შეარჩევენ.",
      levelLabel: "დონე",
      scheduleLabel: "განრიგი",
      scheduleUnknown: "მიმდინარე განრიგისთვის დაგვირეკე",
      ctaHeading: "არ იცი, საიდან დაიწყო?",
      ctaBody: "დაგვირეკე — დაგეხმარებით სწორი დისციპლინისა და ჯგუფის არჩევაში.",
    },
    pricing: {
      pageHeading: "აბონემენტი",
      pageIntro: "ჯგუფური და ინდივიდუალური ვარჯიშები APEX MMA Club-ში.",
      unknownHeading: "ფასები მოთხოვნით",
      unknownBody:
        "აბონემენტის ფასების, ინდივიდუალური ვარჯიშისა და პირველი ვარჯიშის შესახებ დაგვირეკე ან მოგვწერე.",
      messageInstagram: "მოგვწერე Instagram-ზე",
      choosePlan: "დაგვიკავშირდი",
    },
    about: {
      pageHeading: "APEX-ის შესახებ",
      storyHeading: "მეტი, ვიდრე დარბაზი",
      valuesHeading: "ჩვენი ღირებულებები",
      coachesHeading: "მწვრთნელები",
      coachSoonName: "მწვრთნელი მალე",
      coachSoonRole: "უერთდება APEX-ის გუნდს",
      coachSoonBio: "ახალი მწვრთნელის პროფილი აქ გამოქვეყნდება.",
      fightersHeading: "APEX-ის მებრძოლები",
      fightersSub: "სპორტსმენები, რომლებიც APEX-ის სახელით გამოდიან შეჯიბრებებზე.",
      fighterRole: "APEX-ის მებრძოლი",
    },
    contact: {
      pageHeading: "დაგვიკავშირდი",
      pageIntro:
        "კითხვები, პირველი ვარჯიში თუ ინდივიდუალური ვარჯიში — დაგვირეკე, მოგვწერე ან მოდი დარბაზში საბურთალოზე.",
      emailLabel: "ელფოსტა",
      instagramLabel: "Instagram",
      tiktokLabel: "TikTok",
      mapTitle: "რუკა: APEX MMA Club, თ. იოსებიძის ქ. N57, თბილისი",
      directHeading: "დაგვირეკე ან მოგვწერე",
      directBody: "ჩვენთან დაკავშირების ყველაზე სწრაფი გზა ზარი ან Instagram-ზე მოწერაა.",
      messageInstagram: "მოგვწერე Instagram-ზე",
    },
    footer: {
      quickLinks: "სწრაფი ბმულები",
      contactHeading: "კონტაქტი",
      followHeading: "გამოგვყევი",
      rights: "ყველა უფლება დაცულია.",
    },
  },
};
