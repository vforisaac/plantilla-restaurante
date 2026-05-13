export type NavItem = {
  label: string;
  href: string;
};

export type TrustBadge = {
  value: string;
  label: string;
};

export type HeroMedia = {
  imageUrl: string;
  alt: string;
};

export type HeroConfig = {
  badge: string;
  headline: string;
  subheadline: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  trustBadges: TrustBadge[];
  media: {
    primary: HeroMedia;
    secondary: HeroMedia;
    accent: HeroMedia;
  };
};

export type MenuCategory = {
  id: string;
  label: string;
};

export type DishItem = {
  name: string;
  description: string;
  categoryId: string;
  price: string;
  tag: string;
  imageUrl?: string;
  imageAlt?: string;
};

export type ExperienceSection = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: HeroMedia;
};

export type ConceptSection = {
  id: string;
  title: string;
  subtitle: string;
  story: string;
  chefName: string;
  chefRole: string;
  philosophyPoints: string[];
  image: HeroMedia;
};

export type ReservationStep = {
  title: string;
  description: string;
};

export type ReservationFlowSection = {
  id: string;
  title: string;
  subtitle: string;
  steps: ReservationStep[];
  reassurancePoints: string[];
  ctaLabel: string;
};

export type GalleryCategory = {
  id: string;
  label: string;
};

export type GalleryItem = {
  categoryId: string;
  title: string;
  caption: string;
  imageUrl: string;
  alt: string;
};

export type ReviewSummary = {
  ratingLabel: string;
  ratingValue: string;
  totalReviews: string;
  sourceLabel: string;
};

export type ReviewItem = {
  name: string;
  role: string;
  occasion: string;
  quote: string;
  rating: number;
};

export type OpeningHour = {
  day: string;
  hours: string;
};

export type FooterLink = {
  label: string;
  href: string;
};

export type ThemeConfig = {
  background: string;
  backgroundGradientTo: string;
  panel: string;
  panelStrong: string;
  text: string;
  mutedText: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  border: string;
  glow: string;
  whatsapp: string;
  whatsappForeground: string;
};

export type SEOConfig = {
  title: string;
  description: string;
  keywords: string[];
  siteUrl: string;
  ogImage: string;
  locale: string;
  language: string;
};

export type BusinessConfig = {
  businessName: string;
  businessType: string;
  city: string;
  country: string;
  uiLabels: {
    stepPrefix: string;
    priceLabel: string;
    dishTagLabel: string;
    menuItemCtaLabel: string;
    whatsappLabel: string;
    instagramLabel: string;
    reviewOccasionLabel: string;
  };
  navbar: {
    links: NavItem[];
    bookingCtaLabel: string;
    mobileMenuLabel: string;
  };
  hero: HeroConfig;
  menu: {
    id: string;
    title: string;
    subtitle: string;
    categories: MenuCategory[];
    dishes: DishItem[];
  };
  experience: ExperienceSection;
  concept: ConceptSection;
  reservationFlow: ReservationFlowSection;
  gallery: {
    id: string;
    title: string;
    subtitle: string;
    categories: GalleryCategory[];
    items: GalleryItem[];
  };
  reviews: {
    id: string;
    title: string;
    subtitle: string;
    summary: ReviewSummary;
    items: ReviewItem[];
  };
  location: {
    id: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    addressLine: string;
    cityLine: string;
    hoursLabel: string;
    openingHours: OpeningHour[];
    mapsEmbedUrl: string;
    directionsLabel: string;
    directionsHref: string;
    reserveLabel: string;
  };
  contact: {
    phoneLabel: string;
    whatsappNumber: string;
    whatsappMessage: string;
    instagramHandle: string;
    instagramUrl: string;
  };
  finalCta: {
    title: string;
    subtitle: string;
    buttonLabel: string;
    trustLine: string;
  };
  footer: {
    brandDescription: string;
    contactTitle: string;
    quickLinksTitle: string;
    hoursTitle: string;
    legalTitle: string;
    quickLinks: FooterLink[];
    legalLinks: FooterLink[];
    copyright: string;
  };
  floatingWhatsApp: {
    desktopLabel: string;
    mobileLabel: string;
    iconText: string;
  };
  theme: ThemeConfig;
  seo: SEOConfig;
};
