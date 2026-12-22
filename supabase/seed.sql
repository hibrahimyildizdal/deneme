-- ============================================================
-- INITIAL SEED DATA (Turkish Askane-Style Studio Showcase)
-- 001_init.sql çalıştırıldıktan sonra çalıştırın.
-- ============================================================

insert into public.site_settings (id)
values (1)
on conflict (id) do nothing;

-- Client Logos (12 items — 6x2 grid)
insert into public.client_logos (name, sort_order, is_active) values
  ('Joko', 1, true),
  ('Sifflet', 2, true),
  ('Tomorro', 3, true),
  ('Gigi', 4, true),
  ('Kimple', 5, true),
  ('SupplyOS', 6, true),
  ('Cyruss', 7, true),
  ('HelloAsso', 8, true),
  ('iLeo', 9, true),
  ('Tortilla', 10, true),
  ('Paxity', 11, true),
  ('Formind', 12, true);

-- Projects (7 featured rows matching Askane)
insert into public.projects (slug, index_label, title, summary, disciplines, year, client_name, cover_image_url, case_study_body, is_featured, sort_order, is_active) values
  ('joko', '01', 'Joko', 'Milyonlarca kullanıcının alışveriş deneyimini yeniden kurgulayan web ve marka sistemi.', 'Branding, Webflow, Motion', '2026', 'Joko', '/images/project-saas.png', 'Joko için dönüşüm odaklı yeni nesil tasarım sistemi, interaktif ürün sayfaları ve yüksek hızlı kampanya şablonları geliştirildi.', true, 1, true),
  ('tomorro', '02', 'Tomorro', 'B2B sözleşme yönetimi SaaS platformu için modern ürün dili ve kurumsal site.', 'Web, UX/UI, Design System', '2026', 'Tomorro', '/images/project-brand.png', 'Karmaşık hukuk ve sözleşme süreçlerini sadeleştiren, kurumsal güven veren karanlık/aydınlık hibrit arayüz mimarisi.', true, 2, true),
  ('sifflet-data', '03', 'Sifflet Data', 'Veri gözlemlenebilirliği lideri için yüksek performanslı pazarlama sitesi.', 'Branding, Web, Motion', '2025', 'Sifflet', '/images/project-saas.png', 'Kurumsal veri ekiplerine hitap eden teknik netlikte tipografi, animasyonlu ürün akışları ve modüler CMS altyapısı.', true, 3, true),
  ('gigi', '04', 'Gigi', 'Eğitim ve yapay zekâ girişimi için cesur görsel kimlik ve lansman deneyimi.', 'Identity, Landing Page', '2025', 'Gigi', '/images/project-brand.png', 'Sıfırdan marka stratejisi, özel illüstrasyon dili ve yatırımcı sunumuna uyumlu etkileşimli web vitrini.', true, 4, true),
  ('cyruss', '05', 'Cyruss', 'Siber güvenlik platformu için rafine karanlık mod ürün deneyimi.', 'UX Product, Web', '2025', 'Cyruss', '/images/project-saas.png', 'Gerçek zamanlı tehdit izleme panelleri, sadeleştirilmiş bilgi mimarisi ve dönüşüm artıran demo rezervasyon akışı.', true, 5, true),
  ('supplyos', '06', 'SupplyOS', 'E-ticaret lojistiğini tek ekranda birleştiren yeni nesil B2B vitrin.', 'Branding, Webflow, SaaS', '2025', 'SupplyOS', '/images/project-brand.png', 'Modüler bileşen kütüphanesi, çok dilli sayfa yapısı ve hızlı büyüme ekibi için kolay yönetilebilir içerik paneli.', true, 6, true),
  ('ileo', '07', 'iLeo', 'Kamu ve özel sektör için erişilebilir, hızlı ve modern dijital dönüşüm sitesi.', 'Web, Erişilebilirlik, SEO', '2024', 'iLeo', '/images/project-saas.png', 'WCAG uyumlu yüksek kontrast tasarım, 98+ Lighthouse performansı ve sürdürülebilir tasarım kütüphanesi.', true, 7, true)
on conflict (slug) do nothing;

-- Offers (7 scroll-pinned cards)
insert into public.offers (index_label, category, title, price_amount, price_suffix, duration_label, description, deliverables, accent_color, sort_order, is_active) values
  ('01', 'Başlat', 'Landing Page', 1900, 'KDV hariç', '2 gün', 'Ürününüzü veya kampanyanızı hızla test etmek için yüksek dönüşümlü tek sayfa tasarım ve yayına alma.', '["Özel tasarım yönelimi", "Duyarlı geliştirme", "SEO & hız optimizasyonu", "Sınırsız revizyon"]'::jsonb, '#ff6a1a', 1, true),
  ('02', 'Başlat', 'Motion Design — Launch', 3200, 'KDV hariç', '6 gün', 'Ürün lansmanınızı sosyal medya ve web''de öne çıkaran sinematik ürün tanıtım filmi.', '["Senaryo & storyboard", "60-90 sn ürün videosu", "Sosyal medya dikey kesitleri", "Özel ses tasarımı"]'::jsonb, '#ff2e7e', 2, true),
  ('03', 'İnşa Et', 'Branding & Kimlik', 2200, 'KDV hariç', '4 - 6 hafta', 'Logo, renk sistemi, tipografi ve marka rehberiyle baştan sona tutarlı bir görsel dünya.', '["Stratejik konumlandırma", "Logo & ikon sistemi", "Renk ve tipografi kılavuzu", "Sosyal medya & sunum şablonları"]'::jsonb, '#ffb27a', 3, true),
  ('04', 'İnşa Et', 'Kurumsal Web Sitesi', 3800, 'KDV hariç', '4 - 6 hafta', 'Yönetim panelli, SEO odaklı, mikro etkileşimlerle zenginleştirilmiş çok sayfalı modern web sitesi.', '["Özel UI/UX tasarım", "Next.js & Supabase CMS", "Animasyon & performans ayarı", "Yönetim paneli eğitimi"]'::jsonb, '#ff6a1a', 4, true),
  ('05', 'İnşa Et', 'UX Product (SaaS)', 6300, 'KDV hariç', '3 - 8 hafta', 'Karmaşık SaaS akışlarını sadeleştiren, geliştirici dostu Figma tasarım sistemi ve prototipler.', '["Kullanıcı akışları & wireframe", "Yüksek sadakatli arayüzler", "Ölçeklenebilir design system", "Etkileşimli prototip"]'::jsonb, '#ff2e7e', 5, true),
  ('06', 'Sürekli Üretim', 'Stüdyo Tasarım Aboneliği', 1900, '/ ay', '25 saat / ay', 'Düzenli tasarım, yeni sayfalar, kampanya görselleri ve arayüz iyileştirmeleri için esnek aylık destek.', '["Aylık 25 saat kıdemli tasarım", "Hızlı teslimat kanalı", "Web + ürün + sunum desteği", "İstediğiniz zaman duraklatın"]'::jsonb, '#ffb27a', 6, true),
  ('07', 'Sürekli Üretim', '1-Day Sprint', 690, '/ gün', 'Min. 3 gün / ay', 'Belirli bir lansman, sunum veya sayfa yenilemesi için odaklanmış günlük tasarım desteği.', '["Günlük tam odak üretim", "Aynı gün canlı önizleme", "Esnek planlama", "Doğrudan kıdemli direktör"]'::jsonb, '#ff6a1a', 7, true);

-- Method Steps (3 cards)
insert into public.method_steps (step_number, title, description, mockup_type, highlights, sort_order, is_active) values
  ('01', 'Önce sizi dinliyoruz.', '15 dakikalık net bir keşif görüşmesinde hedeflerinizi, kullanıcılarınızı ve önceliklerinizi belirliyoruz. Gereksiz toplantı yok; doğrudan somut yol haritası.', 'listen', '["15 dk keşif görüşmesi", "Net brief ve zaman çizelgesi", "Sabit & şeffaf bütçe"]'::jsonb, 1, true),
  ('02', 'Sonra birlikte üretiyoruz.', 'Tasarım, geliştirme ve yapay zekâ hızlandırmalı üretim sürecini canlı bağlantı üzerinden anlık takip ediyor, her aşamada yorum bırakabiliyorsunuz.', 'create', '["Canlı Figma / önizleme linki", "Günlük ilerleme güncellemeleri", "Sınırsız ince ayar"]'::jsonb, 2, true),
  ('03', 'Ve siz keyfini sürün.', 'Yüksek Lighthouse skorlu, yönetim panelinden tek tıkla güncellenebilen, Vercel''de yayına hazır projenizi eksiksiz teslim ediyoruz.', 'launch', '["98+ hız & SEO skoru", "Tam kontrol yönetim paneli", "Yayın sonrası destek"]'::jsonb, 3, true);

-- Team Members (2 founders)
insert into public.team_members (name, role, bio, photo_url, sort_order, is_active) values
  ('Emre', 'Tasarım & Web Mühendisi', 'Yüksek performanslı arayüzler, mikro etkileşimler ve ölçeklenebilir modern web mimarileri inşa ediyor.', '/images/team-portrait.png', 1, true),
  ('Deniz', 'Kurucu & Kreatif Direktör', 'Marka stratejisi, B2B ürün deneyimi ve yapay zekâ destekli yaratıcı süreçlerin yönetiminden sorumlu.', '/images/team-portrait.png', 2, true);

-- Testimonials (4 bento cards)
insert into public.testimonials (quote, author_name, author_role, company, feature_image_url, layout_variant, sort_order, is_active) values
  ('Ekip beklentilerimizin çok üzerinde bir hız ve tasarım kalitesi sundu. Yeni sitemiz yayına girdikten sonraki ilk ayda nitelikli demo taleplerimiz iki katına çıktı.', 'Selin Kaya', 'Pazarlama Direktörü', 'Sifflet Data', '/images/project-saas.png', 'wide', 1, true),
  ('Karmaşık ürünümüzü dakikalar içinde anlaşılır kılan sade ve karakterli bir görsel dil kurdular.', 'Kaan Demir', 'Kurucu Ortak', 'SupplyOS', null, 'half', 2, true),
  ('Hem marka kimliği hem de yönetim paneli aynı titizlikle ele alındı. Artık kampanya sayfalarını dakikalar içinde güncelliyoruz.', 'Zeynep Aydın', 'Ürün Lideri', 'Joko', null, 'half', 3, true),
  ('Doğrudan senior ekiple çalışmanın farkını ilk günden hissettik. İletişim net, teslimler dakiktir ve sonuçlar gerçekten ölçülebilir.', 'Mert Öztürk', 'CEO', 'SmartProspective', '/images/project-brand.png', 'wide', 4, true);

-- Custom Sections (extensible CMS area for any future frontend page/section)
insert into public.custom_sections (section_key, page_slug, title, subtitle, body, content_json, sort_order, is_active) values
  ('legal-notice', '/yasal', 'Yasal Bildirim ve Gizlilik', 'Kişisel verilerin korunması ve kullanım koşulları', 'Bu alan yönetim panelindeki "Özel Bölümler" sekmesinden güncellenebilir. İleride ekleyeceğiniz tüm yeni ön yüz sayfaları ve kampanya blokları bu yapı üzerinden dinamik olarak yönetilir.', '{"company": "askane. Studio", "updated": "2026-12-22"}'::jsonb, 1, true)
on conflict (section_key) do nothing;
