-- ============================================================
-- ASKANE STYLE STUDIO SHOWCASE & CMS — SUPABASE SCHEMA
-- ============================================================
-- Çalıştırmak için: Supabase Dashboard -> SQL Editor -> New Query
-- veya Supabase CLI: supabase db push
-- ============================================================

create extension if not exists "pgcrypto";

-- Ortak updated_at trigger fonksiyonu
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- ------------------------------------------------------------
-- 1. SITE SETTINGS (Singleton id = 1)
-- Global marka bilgileri ve tekil ön yüz bölüm metinleri
-- ------------------------------------------------------------
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  brand_name text not null default 'askane.',
  tagline text not null default 'Yapay zekâ ile güçlendirilmiş tasarım stüdyosu',
  seo_title text not null default 'askane. | Yapay Zekâ ile Güçlendirilmiş Tasarım Ajansı',
  seo_description text not null default 'İnsan eliyle şekillendirilen, yapay zekâ ile parlatılan B2B marka, web, ürün ve motion tasarım stüdyosu.',
  location_text text not null default 'İstanbul & Uzaktan',
  contact_email text not null default 'merhaba@askane.studio',
  contact_phone text not null default '+90 212 000 00 00',
  showreel_url text not null default 'https://vimeo.com/1246439147',
  currency_symbol text not null default '€',

  -- Navbar & Footer
  nav_links jsonb not null default '[
    {"label": "Projeler", "href": "#projeler"},
    {"label": "Hizmetler", "href": "#hizmetler"},
    {"label": "Metot", "href": "#metot"},
    {"label": "Ekip", "href": "#ekip"}
  ]'::jsonb,
  nav_cta_label text not null default 'Görüşme Planla',
  footer_cta_title text not null default 'Aklınızda bir fikir mi var?',
  footer_cta_accent text not null default 'Birlikte şekillendirelim.',
  footer_cta_body text not null default 'B2B girişimler ve markalar için yüksek dönüşümlü web siteleri, arayüzler ve marka kimlikleri üretiyoruz.',
  footer_copyright text not null default '© 2026 askane. Tüm hakları saklıdır.',
  social_links jsonb not null default '[
    {"label": "LinkedIn", "href": "https://linkedin.com"},
    {"label": "X / Twitter", "href": "https://x.com"},
    {"label": "Instagram", "href": "https://instagram.com"},
    {"label": "Dribbble", "href": "https://dribbble.com"}
  ]'::jsonb,

  -- Hero Bölümü
  hero_kicker text not null default 'Yapay zekâ destekli tasarım stüdyosu',
  hero_title_line1 text not null default 'İnsanlar tarafından şekillendirildi.',
  hero_title_accent text not null default 'Yapay zekâ ile parlatıldı.',
  hero_subtitle text not null default 'Markanız, web siteniz, SaaS ürününüz ve lansman videolarınız için tek bir stüdyo. Yaratıcılık insana ait; hız ve kusursuzluk teknolojiden gelir.',
  hero_cta_primary text not null default '15 Dakika Ayır',
  hero_cta_secondary text not null default 'Projeleri Gör',
  hero_showreel_label text not null default 'Showreel''i izle',
  hero_image_url text not null default '/images/hero-sculpture.png',

  -- Müşteri Logoları Bölümü
  logos_kicker text not null default 'Bize güvenen markalar',
  logos_accent text not null default 'Girişimler, SaaS ekipleri ve büyüyen markalar.',

  -- Manifesto Bölümü
  manifesto_text text not null default 'Sadece tasarım üretmiyoruz; fikirlerinize hayat veriyoruz. Markanız, web siteniz, ürününüz ve videolarınız için tek bir yaratıcı ekip.',
  manifesto_accent_word text not null default 'fikirlerinize',

  -- Projeler Bölümü
  projects_title text not null default 'Seçili projelerimiz.',
  projects_hint text not null default 'Bir satırın üzerine gelin: mercek projeyi tam renkli gösterir.',

  -- Hizmetler Bölümü
  offers_title text not null default 'Hizmetlerinizi seçin.',
  offers_accent text not null default 'Brief''inizi oluşturun.',
  offers_subtitle text not null default 'Şeffaf başlangıç fiyatları, net teslim süreleri ve esnek kapsam. İhtiyacınız olan hizmetleri tek tıkla brief çubuğuna ekleyin.',

  -- Metot ve Garantiler Bölümü
  method_title text not null default 'İnce düşünülmüş',
  method_accent text not null default 'bir çalışma metodu!',
  lighthouse_scores jsonb not null default '{
    "performance": 98,
    "bestPractices": 95,
    "seo": 100,
    "accessibility": 97
  }'::jsonb,
  revisions_title text not null default 'Sınırsız revizyon',
  revisions_description text not null default 'Proje onaylanana kadar her detay üzerinde birlikte ince ayar yapıyoruz.',
  satisfaction_rate integer not null default 100,
  satisfaction_label text not null default 'müşteri memnuniyeti',

  -- Ekip Bölümü
  team_watermark text not null default 'Ekibimiz',
  team_photo_url text not null default '/images/team-portrait.png',

  -- Referans / Yorumlar Bölümü
  testimonials_title text not null default 'Bizi müşterilerimiz',
  testimonials_accent text not null default 'daha iyi anlatır!',

  -- İletişim & Referans Programı Bölümü
  contact_title text not null default 'Projenizden',
  contact_accent text not null default 'bahsedelim',
  contact_subtitle text not null default 'Takvimden uygun bir 15 dakikalık slot seçin veya doğrudan mesaj bırakın. Aynı gün içinde dönüş yapalım.',
  referral_heading text not null default 'Bize yeni bir müşteri yönlendirin, imzalanan her proje için %10 komisyon kazanın.',
  referral_cta text not null default 'Tanıştıracağım biri var',

  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 2. CLIENT LOGOS
-- ------------------------------------------------------------
create table if not exists public.client_logos (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  logo_url text,
  website_url text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 3. PROJECTS (Seçili Projeler & Vaka Analizleri)
-- ------------------------------------------------------------
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  index_label text not null default '01',
  title text not null,
  summary text not null,
  disciplines text not null default 'Branding, Web',
  year text not null default '2026',
  client_name text not null default '',
  cover_image_url text,
  case_study_body text not null default '',
  live_url text,
  is_featured boolean not null default true,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 4. OFFERS (Hizmetler & Brief Oluşturucu)
-- ------------------------------------------------------------
create table if not exists public.offers (
  id uuid primary key default gen_random_uuid(),
  index_label text not null default '01',
  category text not null default 'Başlat',
  title text not null,
  price_amount numeric(10, 2) not null default 0,
  price_suffix text not null default 'KDV hariç',
  duration_label text not null default '2 gün',
  description text not null,
  deliverables jsonb not null default '[]'::jsonb,
  accent_color text not null default '#ff6a1a',
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 5. METHOD STEPS (Metodoloji Kartları)
-- ------------------------------------------------------------
create table if not exists public.method_steps (
  id uuid primary key default gen_random_uuid(),
  step_number text not null default '01',
  title text not null,
  description text not null,
  mockup_type text not null default 'listen' check (mockup_type in ('listen', 'create', 'launch')),
  highlights jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 6. TEAM MEMBERS (Ekip)
-- ------------------------------------------------------------
create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  bio text not null,
  photo_url text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 7. TESTIMONIALS (Müşteri Yorumları)
-- ------------------------------------------------------------
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  quote text not null,
  author_name text not null,
  author_role text not null,
  company text not null,
  avatar_url text,
  feature_image_url text,
  layout_variant text not null default 'half' check (layout_variant in ('wide', 'half')),
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 8. CUSTOM SECTIONS (Gelecek tüm ön yüz sayfaları/bölümleri için)
-- ------------------------------------------------------------
create table if not exists public.custom_sections (
  id uuid primary key default gen_random_uuid(),
  section_key text not null unique,
  page_slug text not null default '/',
  title text not null,
  subtitle text not null default '',
  body text not null default '',
  content_json jsonb not null default '{}'::jsonb,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 9. BOOKINGS (Takvimden Alınan Randevular)
-- ------------------------------------------------------------
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  selected_date text not null,
  selected_time text not null,
  customer_name text not null default '',
  customer_email text not null default '',
  notes text not null default '',
  selected_offers jsonb not null default '[]'::jsonb,
  total_estimate numeric(10, 2) not null default 0,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 10. INQUIRIES (İletişim Formu & Referans Talepleri)
-- ------------------------------------------------------------
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  company text not null default '',
  phone text not null default '',
  message text not null default '',
  referral_mode boolean not null default false,
  selected_offers jsonb not null default '[]'::jsonb,
  status text not null default 'new' check (status in ('new', 'contacted', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- updated_at trigger'ları
drop trigger if exists trg_site_settings_updated_at on public.site_settings;
create trigger trg_site_settings_updated_at before update on public.site_settings for each row execute function public.handle_updated_at();

drop trigger if exists trg_client_logos_updated_at on public.client_logos;
create trigger trg_client_logos_updated_at before update on public.client_logos for each row execute function public.handle_updated_at();

drop trigger if exists trg_projects_updated_at on public.projects;
create trigger trg_projects_updated_at before update on public.projects for each row execute function public.handle_updated_at();

drop trigger if exists trg_offers_updated_at on public.offers;
create trigger trg_offers_updated_at before update on public.offers for each row execute function public.handle_updated_at();

drop trigger if exists trg_method_steps_updated_at on public.method_steps;
create trigger trg_method_steps_updated_at before update on public.method_steps for each row execute function public.handle_updated_at();

drop trigger if exists trg_team_members_updated_at on public.team_members;
create trigger trg_team_members_updated_at before update on public.team_members for each row execute function public.handle_updated_at();

drop trigger if exists trg_testimonials_updated_at on public.testimonials;
create trigger trg_testimonials_updated_at before update on public.testimonials for each row execute function public.handle_updated_at();

drop trigger if exists trg_custom_sections_updated_at on public.custom_sections;
create trigger trg_custom_sections_updated_at before update on public.custom_sections for each row execute function public.handle_updated_at();

drop trigger if exists trg_bookings_updated_at on public.bookings;
create trigger trg_bookings_updated_at before update on public.bookings for each row execute function public.handle_updated_at();

drop trigger if exists trg_inquiries_updated_at on public.inquiries;
create trigger trg_inquiries_updated_at before update on public.inquiries for each row execute function public.handle_updated_at();

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================
alter table public.site_settings enable row level security;
alter table public.client_logos enable row level security;
alter table public.projects enable row level security;
alter table public.offers enable row level security;
alter table public.method_steps enable row level security;
alter table public.team_members enable row level security;
alter table public.testimonials enable row level security;
alter table public.custom_sections enable row level security;
alter table public.bookings enable row level security;
alter table public.inquiries enable row level security;

-- Herkes (ziyaretçiler) vitrin verilerini okuyabilir
create policy "public_read_site_settings" on public.site_settings for select using (true);
create policy "public_read_client_logos" on public.client_logos for select using (true);
create policy "public_read_projects" on public.projects for select using (true);
create policy "public_read_offers" on public.offers for select using (true);
create policy "public_read_method_steps" on public.method_steps for select using (true);
create policy "public_read_team_members" on public.team_members for select using (true);
create policy "public_read_testimonials" on public.testimonials for select using (true);
create policy "public_read_custom_sections" on public.custom_sections for select using (true);

-- Ziyaretçiler randevu ve iletişim formu gönderebilir (ama başkalarınınkini okuyamaz)
create policy "public_insert_bookings" on public.bookings for insert with check (true);
create policy "public_insert_inquiries" on public.inquiries for insert with check (true);

-- Yalnızca giriş yapmış (authenticated) admin kullanıcılar tüm CRUD işlemlerini yapabilir
create policy "auth_all_site_settings" on public.site_settings for all to authenticated using (true) with check (true);
create policy "auth_all_client_logos" on public.client_logos for all to authenticated using (true) with check (true);
create policy "auth_all_projects" on public.projects for all to authenticated using (true) with check (true);
create policy "auth_all_offers" on public.offers for all to authenticated using (true) with check (true);
create policy "auth_all_method_steps" on public.method_steps for all to authenticated using (true) with check (true);
create policy "auth_all_team_members" on public.team_members for all to authenticated using (true) with check (true);
create policy "auth_all_testimonials" on public.testimonials for all to authenticated using (true) with check (true);
create policy "auth_all_custom_sections" on public.custom_sections for all to authenticated using (true) with check (true);
create policy "auth_all_bookings" on public.bookings for all to authenticated using (true) with check (true);
create policy "auth_all_inquiries" on public.inquiries for all to authenticated using (true) with check (true);

-- ============================================================
-- STORAGE BUCKET: media
-- ============================================================
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

create policy "public_read_media" on storage.objects
for select using (bucket_id = 'media');

create policy "auth_upload_media" on storage.objects
for insert to authenticated with check (bucket_id = 'media');

create policy "auth_update_media" on storage.objects
for update to authenticated using (bucket_id = 'media');

create policy "auth_delete_media" on storage.objects
for delete to authenticated using (bucket_id = 'media');
