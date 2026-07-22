export interface Business {
  name: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  lat: number;
  lng: number;
  hours: {
    weekdays: string;
    saturday: string;
    sunday: string;
    emergency?: string;
  };
  founded: number;
  license: string;
}

export interface HeroContent {
  headline: string;
  subheadline: string;
  cta: string;
  photo: string;
}

export interface GalleryImage {
  url: string;
  alt: string;
}

export interface Service {
  name: string;
  description: string;
  icon: string;
}

export interface Review {
  text: string;
  author: string;
  rating: number;
  source: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ContactContent {
  headline: string;
  subheadline: string;
  formFields: string[];
}

export interface DesignTokens {
  colors: {
    primary: string;
    primaryLight: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    surfaceAlt: string;
    text: string;
    textLight: string;
    textInverse: string;
    border: string;
    success: string;
    error: string;
  };
  fonts: {
    display: string;
    body: string;
  };
  radius: string;
  shadow: string;
  style: string;
}

export interface SiteContent {
  business: Business;
  hero: HeroContent;
  gallery: GalleryImage[];
  services: Service[];
  reviews: Review[];
  faq: FAQItem[];
  contact: ContactContent;
}
