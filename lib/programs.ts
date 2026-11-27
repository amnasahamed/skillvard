export type ProgramStatus = "active" | "comingSoon";

export type Program = {
  id: string;
  slug: string;
  titleEn: string;
  titleMl: string;
  descriptionEn: string;
  descriptionMl: string;
  outcomeEn: string;
  status: ProgramStatus;
  href: string;
  image: string;
  /** Cover already shows the title/branding, so the card skips the overlay title. */
  imageHasText?: boolean;
  badgeEn?: string;
  badgeMl?: string;
};

export const programs: Program[] = [
  {
    id: "nios",
    slug: "nios-plus-two",
    titleEn: "NIOS 10th & Plus Two",
    titleMl: "NIOS പ്ലസ് ടു",
    descriptionEn:
      "Flexible open schooling with warm mentor support until you pass.",
    descriptionMl:
      "തോൽവി അവസാനമല്ല — സ്നേഹപൂർണ്ണമായ പിന്തുണയോടെ NIOS പൂർത്തിയാക്കുക. പരീക്ഷ പാസാകുന്നതുവരെ കൂടെ.",
    outcomeEn: "Flexible open schooling with warm support until you pass",
    status: "active",
    href: "/nios-plus-two",
    image: "/images/nios-hero.jpg",
    badgeEn: "Admission open",
    badgeMl: "ഇപ്പോൾ അഡ്മിഷൻ",
  },
  {
    id: "teachup",
    slug: "teachup",
    titleEn: "TeachUp: Online Teaching & AI Tools",
    titleMl: "TeachUp — Online Teaching & AI Tools മലയാളത്തിൽ",
    descriptionEn:
      "Learn to teach online, use AI tools like ChatGPT & Gemini, build your tutor profile and get your first students — fully in Malayalam.",
    descriptionMl:
      "Google Meet, Canva, ChatGPT, Gemini മുതൽ CV, LinkedIn, tutor website, ആദ്യ students വരെ — step by step.",
    outcomeEn: "Teach online with confidence using digital and AI tools",
    status: "active",
    href: "/teachup",
    image: "/images/teachup-cover.jpg",
    imageHasText: true,
    badgeEn: "New course",
  },
];

export const activePrograms = programs.filter((p) => p.status === "active");
