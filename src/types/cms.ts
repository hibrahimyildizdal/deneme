export interface NavLinkItem {
  label: string;
  href: string;
}

export interface LighthouseScores {
  performance: number;
  bestPractices: number;
  seo: number;
  accessibility: number;
}

export interface SiteSettings {
  id: number;
  brand_name: string;
  tagline: string;
  seo_title: string;
  seo_description: string;
  location_text: string;
  contact_email: string;
  contact_phone: string;
  showreel_url: string;
  currency_symbol: string;

  nav_links: NavLinkItem[];
  nav_cta_label: string;
  footer_cta_title: string;
  footer_cta_accent: string;
  footer_cta_body: string;
  footer_copyright: string;
  social_links: NavLinkItem[];

  hero_kicker: string;
  hero_title_line1: string;
  hero_title_accent: string;
  hero_subtitle: string;
  hero_cta_primary: string;
  hero_cta_secondary: string;
  hero_showreel_label: string;
  hero_image_url: string;

  logos_kicker: string;
  logos_accent: string;

  manifesto_text: string;
  manifesto_accent_word: string;

  projects_title: string;
  projects_hint: string;

  offers_title: string;
  offers_accent: string;
  offers_subtitle: string;

  method_title: string;
  method_accent: string;
  lighthouse_scores: LighthouseScores;
  revisions_title: string;
  revisions_description: string;
  satisfaction_rate: number;
  satisfaction_label: string;

  team_watermark: string;
  team_photo_url: string;

  testimonials_title: string;
  testimonials_accent: string;

  contact_title: string;
  contact_accent: string;
  contact_subtitle: string;
  referral_heading: string;
  referral_cta: string;

  updated_at?: string;
}

export interface ClientLogo {
  id: string;
  name: string;
  logo_url: string | null;
  website_url: string | null;
  sort_order: number;
  is_active: boolean;
}

export interface ProjectItem {
  id: string;
  slug: string;
  index_label: string;
  title: string;
  summary: string;
  disciplines: string;
  year: string;
  client_name: string;
  cover_image_url: string | null;
  case_study_body: string;
  live_url: string | null;
  is_featured: boolean;
  sort_order: number;
  is_active: boolean;
}

export interface OfferItem {
  id: string;
  index_label: string;
  category: string;
  title: string;
  price_amount: number;
  price_suffix: string;
  duration_label: string;
  description: string;
  deliverables: string[];
  accent_color: string;
  sort_order: number;
  is_active: boolean;
}

export interface MethodStep {
  id: string;
  step_number: string;
  title: string;
  description: string;
  mockup_type: 'listen' | 'create' | 'launch';
  highlights: string[];
  sort_order: number;
  is_active: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo_url: string | null;
  sort_order: number;
  is_active: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author_name: string;
  author_role: string;
  company: string;
  avatar_url: string | null;
  feature_image_url: string | null;
  layout_variant: 'wide' | 'half';
  sort_order: number;
  is_active: boolean;
}

export interface CustomSection {
  id: string;
  section_key: string;
  page_slug: string;
  title: string;
  subtitle: string;
  body: string;
  content_json: Record<string, unknown>;
  sort_order: number;
  is_active: boolean;
}

export interface BookingItem {
  id: string;
  selected_date: string;
  selected_time: string;
  customer_name: string;
  customer_email: string;
  notes: string;
  selected_offers: Array<{ id: string; title: string; price: number }>;
  total_estimate: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  created_at?: string;
}

export interface InquiryItem {
  id: string;
  full_name: string;
  email: string;
  company: string;
  phone: string;
  message: string;
  referral_mode: boolean;
  selected_offers: Array<{ id: string; title: string; price: number }>;
  status: 'new' | 'contacted' | 'archived';
  created_at?: string;
}

export interface CmsBundle {
  settings: SiteSettings;
  clientLogos: ClientLogo[];
  projects: ProjectItem[];
  offers: OfferItem[];
  methodSteps: MethodStep[];
  teamMembers: TeamMember[];
  testimonials: TestimonialItem[];
  customSections: CustomSection[];
  supabaseConfigured: boolean;
}

export type CmsTableName =
  | 'client_logos'
  | 'projects'
  | 'offers'
  | 'method_steps'
  | 'team_members'
  | 'testimonials'
  | 'custom_sections'
  | 'bookings'
  | 'inquiries';
