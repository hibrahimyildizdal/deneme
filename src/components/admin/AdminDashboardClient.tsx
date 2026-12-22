'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Briefcase,
  CalendarDays,
  Check,
  Database,
  ExternalLink,
  FolderKanban,
  Layers,
  LayoutDashboard,
  LogOut,
  MessageSquareQuote,
  Mail,
  Plus,
  Save,
  Settings,
  Sparkles,
  Trash2,
  Upload,
  Users,
  Workflow,
} from 'lucide-react';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';
import type {
  BookingItem,
  ClientLogo,
  CmsBundle,
  CmsTableName,
  CustomSection,
  InquiryItem,
  MethodStep,
  OfferItem,
  ProjectItem,
  SiteSettings,
  TeamMember,
  TestimonialItem,
} from '@/types/cms';
import './admin.css';

type TabId =
  | 'overview'
  | 'settings'
  | 'logos'
  | 'projects'
  | 'offers'
  | 'method'
  | 'team'
  | 'testimonials'
  | 'sections'
  | 'bookings'
  | 'inquiries';

interface Props {
  initialData: CmsBundle;
  initialBookings: BookingItem[];
  initialInquiries: InquiryItem[];
  userEmail: string | null;
}

export function AdminDashboardClient({
  initialData,
  initialBookings,
  initialInquiries,
  userEmail,
}: Props) {
  const router = useRouter();
  const connected = initialData.supabaseConfigured;

  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [settings, setSettings] = useState<SiteSettings>(initialData.settings);
  const [logos, setLogos] = useState<ClientLogo[]>(initialData.clientLogos);
  const [projects, setProjects] = useState<ProjectItem[]>(initialData.projects);
  const [offers, setOffers] = useState<OfferItem[]>(initialData.offers);
  const [methodSteps, setMethodSteps] = useState<MethodStep[]>(initialData.methodSteps);
  const [team, setTeam] = useState<TeamMember[]>(initialData.teamMembers);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(
    initialData.testimonials
  );
  const [sections, setSections] = useState<CustomSection[]>(initialData.customSections);
  const [bookings, setBookings] = useState<BookingItem[]>(initialBookings);
  const [inquiries, setInquiries] = useState<InquiryItem[]>(initialInquiries);

  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ type: 'ok' | 'error'; text: string } | null>(null);

  const notify = (type: 'ok' | 'error', text: string) => {
    setToast({ type, text });
    window.setTimeout(() => setToast(null), 3500);
  };

  const guardConnected = () => {
    if (!connected) {
      notify(
        'error',
        'Önizleme modundasınız. Kalıcı kayıt için .env.local dosyasına Supabase bilgilerinizi ekleyin.'
      );
      return false;
    }
    return true;
  };

  const handleLogout = async () => {
    const supabase = createSupabaseBrowserClient();
    if (supabase) await supabase.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  };

  const saveSettings = async () => {
    if (!guardConnected()) return;
    setSaving(true);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Ayarlar kaydedilemedi');
      setSettings(json.data);
      notify('ok', 'Vitrin ayarları Supabase veritabanına kaydedildi.');
    } catch (e) {
      notify('error', e instanceof Error ? e.message : 'Kayıt hatası');
    } finally {
      setSaving(false);
    }
  };

  const apiMutate = async (
    table: CmsTableName,
    method: 'POST' | 'PATCH' | 'DELETE',
    payload?: object,
    id?: string
  ) => {
    if (!guardConnected()) return null;
    const url =
      method === 'DELETE'
        ? `/api/admin/table/${table}?id=${encodeURIComponent(id ?? '')}`
        : `/api/admin/table/${table}`;
    const res = await fetch(url, {
      method,
      headers: method === 'DELETE' ? undefined : { 'Content-Type': 'application/json' },
      body: method === 'DELETE' ? undefined : JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'İşlem başarısız');
    return json.data;
  };

  const handleUploadImage = async (
    file: File,
    folder: string,
    onDone: (url: string) => void
  ) => {
    if (!guardConnected()) return;
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', folder);
    try {
      const res = await fetch('/api/admin/upload', { method: 'POST', body: formData });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Yükleme başarısız');
      onDone(json.url);
      notify('ok', 'Görsel Supabase Storage (media) bucket içine yüklendi.');
    } catch (e) {
      notify('error', e instanceof Error ? e.message : 'Yükleme hatası');
    }
  };

  const navItems: Array<{ id: TabId; label: string; icon: React.ReactNode; count?: number }> = [
    { id: 'overview', label: 'Genel Bakış', icon: <LayoutDashboard size={16} /> },
    { id: 'settings', label: 'Vitrin & Ayarlar', icon: <Settings size={16} /> },
    { id: 'logos', label: 'Müşteri Logoları', icon: <Sparkles size={16} />, count: logos.length },
    { id: 'projects', label: 'Projeler', icon: <FolderKanban size={16} />, count: projects.length },
    { id: 'offers', label: 'Hizmetler', icon: <Briefcase size={16} />, count: offers.length },
    { id: 'method', label: 'Metot Adımları', icon: <Workflow size={16} />, count: methodSteps.length },
    { id: 'team', label: 'Ekip', icon: <Users size={16} />, count: team.length },
    {
      id: 'testimonials',
      label: 'Yorumlar',
      icon: <MessageSquareQuote size={16} />,
      count: testimonials.length,
    },
    {
      id: 'sections',
      label: 'Özel Bölümler',
      icon: <Layers size={16} />,
      count: sections.length,
    },
    { id: 'bookings', label: 'Randevular', icon: <CalendarDays size={16} />, count: bookings.length },
    { id: 'inquiries', label: 'Talepler', icon: <Mail size={16} />, count: inquiries.length },
  ];

  return (
    <div className="admin-shell">
      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <strong>
            {settings.brand_name.replace(/\.$/, '')}
            <span className="gradient-text">.</span>
          </strong>
          <span className="admin-badge">CMS</span>
        </div>

        <nav className="admin-nav" aria-label="Yönetim menüsü">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`admin-nav-btn ${activeTab === item.id ? 'is-active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.count !== undefined && <span className="admin-nav-count">{item.count}</span>}
            </button>
          ))}
        </nav>

        <div className="admin-footer-actions">
          <Link href="/" className="btn-ghost" style={{ width: '100%' }}>
            Vitrine Git <ExternalLink size={14} />
          </Link>
          {connected && (
            <button
              type="button"
              className="btn-ghost"
              style={{ width: '100%' }}
              onClick={handleLogout}
            >
              <LogOut size={14} /> Çıkış Yap
            </button>
          )}
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="admin-main">
        <div className="admin-topbar">
          <div>
            <h1 style={{ fontSize: '1.65rem', fontWeight: 600, letterSpacing: '-0.025em' }}>
              {navItems.find((n) => n.id === activeTab)?.label}
            </h1>
            <small style={{ color: 'var(--text-muted)' }}>
              {connected
                ? `Supabase bağlı • ${userEmail ?? 'Oturum açık'}`
                : 'Önizleme modu • Supabase bağlantı ayarları bekleniyor'}
            </small>
          </div>
          <span className={`status-pill ${connected ? 'is-ok' : 'is-warn'}`}>
            <Database size={12} style={{ verticalAlign: 'middle', marginRight: '0.3rem' }} />
            {connected ? 'Supabase Bağlı' : 'Bağlantı Bekleniyor'}
          </span>
        </div>

        {!connected && (
          <div className="admin-banner">
            <div>
              <strong>Supabase Kurulumu Gerekli:</strong> Kalıcı kayıt ve Auth girişi için{' '}
              <code>.env.local</code> (veya Vercel Environment Variables) içine{' '}
              <code>NEXT_PUBLIC_SUPABASE_URL</code> ve{' '}
              <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> ekleyin, ardından{' '}
              <code>supabase/migrations/001_init.sql</code> ve <code>supabase/seed.sql</code>{' '}
              dosyalarını SQL Editor&apos;da çalıştırın.
            </div>
          </div>
        )}

        {/* TAB: OVERVIEW */}
        {activeTab === 'overview' && (
          <div>
            <div className="admin-stats">
              <div className="admin-stat-card">
                <small>Projeler</small>
                <strong>{projects.length}</strong>
              </div>
              <div className="admin-stat-card">
                <small>Hizmet Paketleri</small>
                <strong>{offers.length}</strong>
              </div>
              <div className="admin-stat-card">
                <small>Müşteri Logoları</small>
                <strong>{logos.length}</strong>
              </div>
              <div className="admin-stat-card">
                <small>Özel Bölümler</small>
                <strong>{sections.length}</strong>
              </div>
              <div className="admin-stat-card">
                <small>Randevular</small>
                <strong>{bookings.length}</strong>
              </div>
              <div className="admin-stat-card">
                <small>İletişim Talepleri</small>
                <strong>{inquiries.length}</strong>
              </div>
            </div>

            <div className="admin-card">
              <h3>Veritabanı ve Tablo Yapısı (Supabase PostgreSQL)</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.65 }}>
                Ön yüzdeki her alan doğrudan veritabanı tablolarına bağlıdır. Gelecekte
                ekleyeceğiniz her yeni sayfa veya kampanya bloğu için{' '}
                <strong>Özel Bölümler</strong> (<code>custom_sections</code>) tablosunu
                kullanabilirsiniz.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1rem' }}>
                {[
                  'site_settings',
                  'client_logos',
                  'projects',
                  'offers',
                  'method_steps',
                  'team_members',
                  'testimonials',
                  'custom_sections',
                  'bookings',
                  'inquiries',
                  'storage: media',
                ].map((t) => (
                  <span key={t} className="method-pill">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB: SETTINGS */}
        {activeTab === 'settings' && (
          <div>
            <div className="admin-card">
              <h3>Marka, SEO ve İletişim</h3>
              <div className="field-row">
                <div className="field-group">
                  <label>Marka Adı</label>
                  <input
                    className="dark-input"
                    value={settings.brand_name}
                    onChange={(e) => setSettings({ ...settings, brand_name: e.target.value })}
                  />
                </div>
                <div className="field-group">
                  <label>Para Birimi Sembolü</label>
                  <input
                    className="dark-input"
                    value={settings.currency_symbol}
                    onChange={(e) =>
                      setSettings({ ...settings, currency_symbol: e.target.value })
                    }
                  />
                </div>
              </div>
              <div className="field-row">
                <div className="field-group">
                  <label>SEO Başlığı</label>
                  <input
                    className="dark-input"
                    value={settings.seo_title}
                    onChange={(e) => setSettings({ ...settings, seo_title: e.target.value })}
                  />
                </div>
                <div className="field-group">
                  <label>Konum Metni</label>
                  <input
                    className="dark-input"
                    value={settings.location_text}
                    onChange={(e) =>
                      setSettings({ ...settings, location_text: e.target.value })
                    }
                  />
                </div>
              </div>
              <div className="field-row">
                <div className="field-group">
                  <label>İletişim E-posta</label>
                  <input
                    className="dark-input"
                    value={settings.contact_email}
                    onChange={(e) =>
                      setSettings({ ...settings, contact_email: e.target.value })
                    }
                  />
                </div>
                <div className="field-group">
                  <label>Showreel Video URL</label>
                  <input
                    className="dark-input"
                    value={settings.showreel_url}
                    onChange={(e) =>
                      setSettings({ ...settings, showreel_url: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            <div className="admin-card">
              <h3>Hero Bölümü</h3>
              <div className="field-group">
                <label>Üst Etiket (Kicker)</label>
                <input
                  className="dark-input"
                  value={settings.hero_kicker}
                  onChange={(e) => setSettings({ ...settings, hero_kicker: e.target.value })}
                />
              </div>
              <div className="field-row">
                <div className="field-group">
                  <label>Başlık 1. Satır</label>
                  <input
                    className="dark-input"
                    value={settings.hero_title_line1}
                    onChange={(e) =>
                      setSettings({ ...settings, hero_title_line1: e.target.value })
                    }
                  />
                </div>
                <div className="field-group">
                  <label>Başlık Vurgu (İtalik Gradyan)</label>
                  <input
                    className="dark-input"
                    value={settings.hero_title_accent}
                    onChange={(e) =>
                      setSettings({ ...settings, hero_title_accent: e.target.value })
                    }
                  />
                </div>
              </div>
              <div className="field-group">
                <label>Alt Başlık</label>
                <textarea
                  className="dark-textarea"
                  value={settings.hero_subtitle}
                  onChange={(e) =>
                    setSettings({ ...settings, hero_subtitle: e.target.value })
                  }
                />
              </div>
              <div className="field-group">
                <label>Hero Arka Plan Görseli</label>
                <div className="upload-inline">
                  <input
                    className="dark-input"
                    value={settings.hero_image_url}
                    onChange={(e) =>
                      setSettings({ ...settings, hero_image_url: e.target.value })
                    }
                  />
                  <label className="btn-ghost" style={{ whiteSpace: 'nowrap' }}>
                    <Upload size={14} /> Yükle
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) {
                          handleUploadImage(f, 'hero', (url) =>
                            setSettings((s) => ({ ...s, hero_image_url: url }))
                          );
                        }
                      }}
                    />
                  </label>
                </div>
              </div>
            </div>

            <div className="admin-card">
              <h3>Manifesto, Lighthouse ve Referans Programı</h3>
              <div className="field-group">
                <label>Manifesto Metni</label>
                <textarea
                  className="dark-textarea"
                  value={settings.manifesto_text}
                  onChange={(e) =>
                    setSettings({ ...settings, manifesto_text: e.target.value })
                  }
                />
              </div>
              <div className="field-row">
                <div className="field-group">
                  <label>Manifesto Vurgulu Kelime</label>
                  <input
                    className="dark-input"
                    value={settings.manifesto_accent_word}
                    onChange={(e) =>
                      setSettings({ ...settings, manifesto_accent_word: e.target.value })
                    }
                  />
                </div>
                <div className="field-group">
                  <label>Memnuniyet Oranı (%)</label>
                  <input
                    type="number"
                    className="dark-input"
                    value={settings.satisfaction_rate}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        satisfaction_rate: Number(e.target.value) || 0,
                      })
                    }
                  />
                </div>
              </div>
              <div className="field-row">
                <div className="field-group">
                  <label>Lighthouse: Performans</label>
                  <input
                    type="number"
                    className="dark-input"
                    value={settings.lighthouse_scores.performance}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        lighthouse_scores: {
                          ...settings.lighthouse_scores,
                          performance: Number(e.target.value) || 0,
                        },
                      })
                    }
                  />
                </div>
                <div className="field-group">
                  <label>Lighthouse: SEO</label>
                  <input
                    type="number"
                    className="dark-input"
                    value={settings.lighthouse_scores.seo}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        lighthouse_scores: {
                          ...settings.lighthouse_scores,
                          seo: Number(e.target.value) || 0,
                        },
                      })
                    }
                  />
                </div>
              </div>
              <div className="field-group">
                <label>Referans Programı Metni</label>
                <input
                  className="dark-input"
                  value={settings.referral_heading}
                  onChange={(e) =>
                    setSettings({ ...settings, referral_heading: e.target.value })
                  }
                />
              </div>
            </div>

            <button
              type="button"
              className="btn-gradient"
              disabled={saving}
              onClick={saveSettings}
            >
              <Save size={16} /> {saving ? 'Kaydediliyor...' : 'Tüm Vitrin Ayarlarını Kaydet'}
            </button>
          </div>
        )}

        {/* TAB: CLIENT LOGOS */}
        {activeTab === 'logos' && (
          <div className="admin-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3>Müşteri Logoları ({logos.length})</h3>
              <button
                type="button"
                className="btn-gradient"
                onClick={async () => {
                  const created = await apiMutate('client_logos', 'POST', {
                    name: 'Yeni Marka',
                    sort_order: logos.length + 1,
                    is_active: true,
                  }).catch((e) => {
                    notify('error', e.message);
                    return null;
                  });
                  if (created) {
                    setLogos((prev) => [...prev, created]);
                    notify('ok', 'Yeni marka eklendi.');
                  }
                }}
              >
                <Plus size={15} /> Yeni Logo Ekle
              </button>
            </div>
            <div className="admin-item-list">
              {logos.map((logo) => (
                <div key={logo.id} className="admin-item-row">
                  <div className="admin-item-info">
                    <div className="field-row">
                      <input
                        className="dark-input"
                        value={logo.name}
                        onChange={(e) =>
                          setLogos((prev) =>
                            prev.map((l) => (l.id === logo.id ? { ...l, name: e.target.value } : l))
                          )
                        }
                      />
                      <input
                        className="dark-input"
                        placeholder="Logo görsel URL (opsiyonel)"
                        value={logo.logo_url ?? ''}
                        onChange={(e) =>
                          setLogos((prev) =>
                            prev.map((l) =>
                              l.id === logo.id ? { ...l, logo_url: e.target.value || null } : l
                            )
                          )
                        }
                      />
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.45rem' }}>
                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={async () => {
                        const updated = await apiMutate('client_logos', 'PATCH', logo).catch(
                          (e) => {
                            notify('error', e.message);
                            return null;
                          }
                        );
                        if (updated) notify('ok', `${logo.name} güncellendi.`);
                      }}
                    >
                      <Check size={14} /> Kaydet
                    </button>
                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={async () => {
                        await apiMutate('client_logos', 'DELETE', undefined, logo.id).catch(
                          (e) => notify('error', e.message)
                        );
                        setLogos((prev) => prev.filter((l) => l.id !== logo.id));
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: PROJECTS */}
        {activeTab === 'projects' && (
          <div className="admin-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3>Projeler &amp; Vaka Analizleri</h3>
              <button
                type="button"
                className="btn-gradient"
                onClick={async () => {
                  const n = projects.length + 1;
                  const created = await apiMutate('projects', 'POST', {
                    slug: `yeni-proje-${Date.now()}`,
                    index_label: String(n).padStart(2, '0'),
                    title: 'Yeni Proje',
                    summary: 'Kısa proje açıklaması.',
                    disciplines: 'Branding, Web',
                    year: '2026',
                    client_name: '',
                    cover_image_url: '/images/project-saas.png',
                    case_study_body: 'Detaylı vaka analizi metni...',
                    is_featured: true,
                    sort_order: n,
                    is_active: true,
                  }).catch((e) => {
                    notify('error', e.message);
                    return null;
                  });
                  if (created) {
                    setProjects((prev) => [...prev, created]);
                    notify('ok', 'Yeni proje eklendi.');
                  }
                }}
              >
                <Plus size={15} /> Yeni Proje
              </button>
            </div>
            <div className="admin-item-list">
              {projects.map((p) => (
                <div key={p.id} className="admin-card" style={{ marginBottom: 0 }}>
                  <div className="field-row">
                    <div className="field-group">
                      <label>Başlık</label>
                      <input
                        className="dark-input"
                        value={p.title}
                        onChange={(e) =>
                          setProjects((prev) =>
                            prev.map((x) => (x.id === p.id ? { ...x, title: e.target.value } : x))
                          )
                        }
                      />
                    </div>
                    <div className="field-group">
                      <label>URL Slug</label>
                      <input
                        className="dark-input"
                        value={p.slug}
                        onChange={(e) =>
                          setProjects((prev) =>
                            prev.map((x) => (x.id === p.id ? { ...x, slug: e.target.value } : x))
                          )
                        }
                      />
                    </div>
                  </div>
                  <div className="field-row">
                    <div className="field-group">
                      <label>Disiplinler</label>
                      <input
                        className="dark-input"
                        value={p.disciplines}
                        onChange={(e) =>
                          setProjects((prev) =>
                            prev.map((x) =>
                              x.id === p.id ? { ...x, disciplines: e.target.value } : x
                            )
                          )
                        }
                      />
                    </div>
                    <div className="field-group">
                      <label>Yıl</label>
                      <input
                        className="dark-input"
                        value={p.year}
                        onChange={(e) =>
                          setProjects((prev) =>
                            prev.map((x) => (x.id === p.id ? { ...x, year: e.target.value } : x))
                          )
                        }
                      />
                    </div>
                  </div>
                  <div className="field-group">
                    <label>Özet</label>
                    <input
                      className="dark-input"
                      value={p.summary}
                      onChange={(e) =>
                        setProjects((prev) =>
                          prev.map((x) => (x.id === p.id ? { ...x, summary: e.target.value } : x))
                        )
                      }
                    />
                  </div>
                  <div className="field-group">
                    <label>Kapak Görseli</label>
                    <div className="upload-inline">
                      <input
                        className="dark-input"
                        value={p.cover_image_url ?? ''}
                        onChange={(e) =>
                          setProjects((prev) =>
                            prev.map((x) =>
                              x.id === p.id
                                ? { ...x, cover_image_url: e.target.value || null }
                                : x
                            )
                          )
                        }
                      />
                      <label className="btn-ghost">
                        <Upload size={14} /> Yükle
                        <input
                          type="file"
                          accept="image/*"
                          hidden
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) {
                              handleUploadImage(f, 'projects', (url) =>
                                setProjects((prev) =>
                                  prev.map((x) =>
                                    x.id === p.id ? { ...x, cover_image_url: url } : x
                                  )
                                )
                              );
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                    <button
                      type="button"
                      className="btn-white"
                      onClick={async () => {
                        const updated = await apiMutate('projects', 'PATCH', p).catch((e) => {
                          notify('error', e.message);
                          return null;
                        });
                        if (updated) notify('ok', `${p.title} güncellendi.`);
                      }}
                    >
                      <Save size={14} /> Kaydet
                    </button>
                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={async () => {
                        await apiMutate('projects', 'DELETE', undefined, p.id).catch((e) =>
                          notify('error', e.message)
                        );
                        setProjects((prev) => prev.filter((x) => x.id !== p.id));
                      }}
                    >
                      <Trash2 size={14} /> Sil
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: OFFERS */}
        {activeTab === 'offers' && (
          <div className="admin-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3>Hizmetler &amp; Fiyatlar</h3>
              <button
                type="button"
                className="btn-gradient"
                onClick={async () => {
                  const n = offers.length + 1;
                  const created = await apiMutate('offers', 'POST', {
                    index_label: String(n).padStart(2, '0'),
                    category: 'Başlat',
                    title: 'Yeni Hizmet',
                    price_amount: 1500,
                    price_suffix: 'KDV hariç',
                    duration_label: '1 hafta',
                    description: 'Hizmet kapsamı açıklaması.',
                    deliverables: ['Teslimat 1', 'Teslimat 2'],
                    accent_color: '#ff6a1a',
                    sort_order: n,
                    is_active: true,
                  }).catch((e) => {
                    notify('error', e.message);
                    return null;
                  });
                  if (created) {
                    setOffers((prev) => [...prev, created]);
                    notify('ok', 'Yeni hizmet eklendi.');
                  }
                }}
              >
                <Plus size={15} /> Yeni Hizmet
              </button>
            </div>
            <div className="admin-item-list">
              {offers.map((o) => (
                <div key={o.id} className="admin-card" style={{ marginBottom: 0 }}>
                  <div className="field-row">
                    <div className="field-group">
                      <label>Hizmet Adı</label>
                      <input
                        className="dark-input"
                        value={o.title}
                        onChange={(e) =>
                          setOffers((prev) =>
                            prev.map((x) => (x.id === o.id ? { ...x, title: e.target.value } : x))
                          )
                        }
                      />
                    </div>
                    <div className="field-group">
                      <label>Kategori</label>
                      <input
                        className="dark-input"
                        value={o.category}
                        onChange={(e) =>
                          setOffers((prev) =>
                            prev.map((x) =>
                              x.id === o.id ? { ...x, category: e.target.value } : x
                            )
                          )
                        }
                      />
                    </div>
                  </div>
                  <div className="field-row">
                    <div className="field-group">
                      <label>Fiyat</label>
                      <input
                        type="number"
                        className="dark-input"
                        value={o.price_amount}
                        onChange={(e) =>
                          setOffers((prev) =>
                            prev.map((x) =>
                              x.id === o.id
                                ? { ...x, price_amount: Number(e.target.value) || 0 }
                                : x
                            )
                          )
                        }
                      />
                    </div>
                    <div className="field-group">
                      <label>Süre Etiketi</label>
                      <input
                        className="dark-input"
                        value={o.duration_label}
                        onChange={(e) =>
                          setOffers((prev) =>
                            prev.map((x) =>
                              x.id === o.id ? { ...x, duration_label: e.target.value } : x
                            )
                          )
                        }
                      />
                    </div>
                  </div>
                  <div className="field-group">
                    <label>Açıklama</label>
                    <input
                      className="dark-input"
                      value={o.description}
                      onChange={(e) =>
                        setOffers((prev) =>
                          prev.map((x) =>
                            x.id === o.id ? { ...x, description: e.target.value } : x
                          )
                        )
                      }
                    />
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                    <button
                      type="button"
                      className="btn-white"
                      onClick={async () => {
                        const updated = await apiMutate('offers', 'PATCH', o).catch((e) => {
                          notify('error', e.message);
                          return null;
                        });
                        if (updated) notify('ok', `${o.title} güncellendi.`);
                      }}
                    >
                      <Save size={14} /> Kaydet
                    </button>
                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={async () => {
                        await apiMutate('offers', 'DELETE', undefined, o.id).catch((e) =>
                          notify('error', e.message)
                        );
                        setOffers((prev) => prev.filter((x) => x.id !== o.id));
                      }}
                    >
                      <Trash2 size={14} /> Sil
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: METHOD STEPS */}
        {activeTab === 'method' && (
          <div className="admin-card">
            <h3>Metot Adımları</h3>
            <div className="admin-item-list">
              {methodSteps.map((s) => (
                <div key={s.id} className="admin-card" style={{ marginBottom: 0 }}>
                  <div className="field-row">
                    <div className="field-group">
                      <label>Başlık</label>
                      <input
                        className="dark-input"
                        value={s.title}
                        onChange={(e) =>
                          setMethodSteps((prev) =>
                            prev.map((x) => (x.id === s.id ? { ...x, title: e.target.value } : x))
                          )
                        }
                      />
                    </div>
                    <div className="field-group">
                      <label>Maket Tipi</label>
                      <select
                        className="dark-select"
                        value={s.mockup_type}
                        onChange={(e) =>
                          setMethodSteps((prev) =>
                            prev.map((x) =>
                              x.id === s.id
                                ? { ...x, mockup_type: e.target.value as MethodStep['mockup_type'] }
                                : x
                            )
                          )
                        }
                      >
                        <option value="listen">Keşif (Waveform)</option>
                        <option value="create">Üretim (Canvas)</option>
                        <option value="launch">Yayın (Skor)</option>
                      </select>
                    </div>
                  </div>
                  <div className="field-group">
                    <label>Açıklama</label>
                    <textarea
                      className="dark-textarea"
                      value={s.description}
                      onChange={(e) =>
                        setMethodSteps((prev) =>
                          prev.map((x) =>
                            x.id === s.id ? { ...x, description: e.target.value } : x
                          )
                        )
                      }
                    />
                  </div>
                  <button
                    type="button"
                    className="btn-white"
                    onClick={async () => {
                      const updated = await apiMutate('method_steps', 'PATCH', s).catch((e) => {
                        notify('error', e.message);
                        return null;
                      });
                      if (updated) notify('ok', `${s.title} güncellendi.`);
                    }}
                  >
                    <Save size={14} /> Kaydet
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: TEAM */}
        {activeTab === 'team' && (
          <div className="admin-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3>Ekip Üyeleri</h3>
              <button
                type="button"
                className="btn-gradient"
                onClick={async () => {
                  const created = await apiMutate('team_members', 'POST', {
                    name: 'Yeni Üye',
                    role: 'Tasarımcı',
                    bio: 'Kısa biyografi...',
                    sort_order: team.length + 1,
                    is_active: true,
                  }).catch((e) => {
                    notify('error', e.message);
                    return null;
                  });
                  if (created) setTeam((prev) => [...prev, created]);
                }}
              >
                <Plus size={15} /> Üye Ekle
              </button>
            </div>
            <div className="admin-item-list">
              {team.map((m) => (
                <div key={m.id} className="admin-card" style={{ marginBottom: 0 }}>
                  <div className="field-row">
                    <div className="field-group">
                      <label>İsim</label>
                      <input
                        className="dark-input"
                        value={m.name}
                        onChange={(e) =>
                          setTeam((prev) =>
                            prev.map((x) => (x.id === m.id ? { ...x, name: e.target.value } : x))
                          )
                        }
                      />
                    </div>
                    <div className="field-group">
                      <label>Rol</label>
                      <input
                        className="dark-input"
                        value={m.role}
                        onChange={(e) =>
                          setTeam((prev) =>
                            prev.map((x) => (x.id === m.id ? { ...x, role: e.target.value } : x))
                          )
                        }
                      />
                    </div>
                  </div>
                  <div className="field-group">
                    <label>Biyografi</label>
                    <input
                      className="dark-input"
                      value={m.bio}
                      onChange={(e) =>
                        setTeam((prev) =>
                          prev.map((x) => (x.id === m.id ? { ...x, bio: e.target.value } : x))
                        )
                      }
                    />
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      type="button"
                      className="btn-white"
                      onClick={async () => {
                        const updated = await apiMutate('team_members', 'PATCH', m).catch((e) => {
                          notify('error', e.message);
                          return null;
                        });
                        if (updated) notify('ok', `${m.name} güncellendi.`);
                      }}
                    >
                      <Save size={14} /> Kaydet
                    </button>
                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={async () => {
                        await apiMutate('team_members', 'DELETE', undefined, m.id).catch((e) =>
                          notify('error', e.message)
                        );
                        setTeam((prev) => prev.filter((x) => x.id !== m.id));
                      }}
                    >
                      <Trash2 size={14} /> Sil
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: TESTIMONIALS */}
        {activeTab === 'testimonials' && (
          <div className="admin-card">
            <h3>Müşteri Yorumları</h3>
            <div className="admin-item-list">
              {testimonials.map((t) => (
                <div key={t.id} className="admin-card" style={{ marginBottom: 0 }}>
                  <div className="field-group">
                    <label>Alıntı</label>
                    <textarea
                      className="dark-textarea"
                      value={t.quote}
                      onChange={(e) =>
                        setTestimonials((prev) =>
                          prev.map((x) => (x.id === t.id ? { ...x, quote: e.target.value } : x))
                        )
                      }
                    />
                  </div>
                  <div className="field-row">
                    <div className="field-group">
                      <label>Ad Soyad</label>
                      <input
                        className="dark-input"
                        value={t.author_name}
                        onChange={(e) =>
                          setTestimonials((prev) =>
                            prev.map((x) =>
                              x.id === t.id ? { ...x, author_name: e.target.value } : x
                            )
                          )
                        }
                      />
                    </div>
                    <div className="field-group">
                      <label>Şirket</label>
                      <input
                        className="dark-input"
                        value={t.company}
                        onChange={(e) =>
                          setTestimonials((prev) =>
                            prev.map((x) =>
                              x.id === t.id ? { ...x, company: e.target.value } : x
                            )
                          )
                        }
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn-white"
                    onClick={async () => {
                      const updated = await apiMutate('testimonials', 'PATCH', t).catch((e) => {
                        notify('error', e.message);
                        return null;
                      });
                      if (updated) notify('ok', `${t.author_name} yorumu güncellendi.`);
                    }}
                  >
                    <Save size={14} /> Kaydet
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: CUSTOM SECTIONS (EXTENSIBLE FOR EVERY FUTURE FRONTEND) */}
        {activeTab === 'sections' && (
          <div className="admin-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div>
                <h3>Özel Bölümler / Gelecek Sayfalar</h3>
                <small style={{ color: 'var(--text-muted)' }}>
                  Gelecekte ekleyeceğiniz her yeni ön yüz sayfası veya kampanya bloğu için
                  anahtar–içerik ve JSONB veri alanı.
                </small>
              </div>
              <button
                type="button"
                className="btn-gradient"
                onClick={async () => {
                  const created = await apiMutate('custom_sections', 'POST', {
                    section_key: `bolum-${Date.now()}`,
                    page_slug: '/',
                    title: 'Yeni Bölüm Başlığı',
                    subtitle: 'Alt başlık',
                    body: 'Bölüm içeriği...',
                    content_json: {},
                    sort_order: sections.length + 1,
                    is_active: true,
                  }).catch((e) => {
                    notify('error', e.message);
                    return null;
                  });
                  if (created) setSections((prev) => [...prev, created]);
                }}
              >
                <Plus size={15} /> Yeni Bölüm
              </button>
            </div>
            <div className="admin-item-list">
              {sections.map((sec) => (
                <div key={sec.id} className="admin-card" style={{ marginBottom: 0 }}>
                  <div className="field-row">
                    <div className="field-group">
                      <label>Anahtar (section_key)</label>
                      <input
                        className="dark-input"
                        value={sec.section_key}
                        onChange={(e) =>
                          setSections((prev) =>
                            prev.map((x) =>
                              x.id === sec.id ? { ...x, section_key: e.target.value } : x
                            )
                          )
                        }
                      />
                    </div>
                    <div className="field-group">
                      <label>Sayfa Yolu (page_slug)</label>
                      <input
                        className="dark-input"
                        value={sec.page_slug}
                        onChange={(e) =>
                          setSections((prev) =>
                            prev.map((x) =>
                              x.id === sec.id ? { ...x, page_slug: e.target.value } : x
                            )
                          )
                        }
                      />
                    </div>
                  </div>
                  <div className="field-group">
                    <label>Başlık</label>
                    <input
                      className="dark-input"
                      value={sec.title}
                      onChange={(e) =>
                        setSections((prev) =>
                          prev.map((x) => (x.id === sec.id ? { ...x, title: e.target.value } : x))
                        )
                      }
                    />
                  </div>
                  <div className="field-group">
                    <label>İçerik</label>
                    <textarea
                      className="dark-textarea"
                      value={sec.body}
                      onChange={(e) =>
                        setSections((prev) =>
                          prev.map((x) => (x.id === sec.id ? { ...x, body: e.target.value } : x))
                        )
                      }
                    />
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      type="button"
                      className="btn-white"
                      onClick={async () => {
                        const updated = await apiMutate('custom_sections', 'PATCH', sec).catch(
                          (e) => {
                            notify('error', e.message);
                            return null;
                          }
                        );
                        if (updated) notify('ok', `${sec.section_key} kaydedildi.`);
                      }}
                    >
                      <Save size={14} /> Kaydet
                    </button>
                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={async () => {
                        await apiMutate('custom_sections', 'DELETE', undefined, sec.id).catch(
                          (e) => notify('error', e.message)
                        );
                        setSections((prev) => prev.filter((x) => x.id !== sec.id));
                      }}
                    >
                      <Trash2 size={14} /> Sil
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: BOOKINGS */}
        {activeTab === 'bookings' && (
          <div className="admin-card">
            <h3>Takvim Randevuları</h3>
            {bookings.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Henüz kayıtlı randevu bulunmuyor. Ana sayfadaki takvimden gönderilen randevular
                burada listelenir.
              </p>
            ) : (
              <div className="admin-item-list">
                {bookings.map((b) => (
                  <div key={b.id} className="admin-item-row">
                    <div className="admin-item-info">
                      <strong>
                        {b.selected_date} — {b.selected_time} ({b.customer_name || 'İsimsiz'})
                      </strong>
                      <small>
                        {b.customer_email || 'E-posta yok'} • Tahmini:{' '}
                        {Number(b.total_estimate).toLocaleString('tr-TR')}{' '}
                        {settings.currency_symbol}
                      </small>
                    </div>
                    <select
                      className="dark-select"
                      style={{ width: '150px' }}
                      value={b.status}
                      onChange={async (e) => {
                        const status = e.target.value as BookingItem['status'];
                        const updated = await apiMutate('bookings', 'PATCH', {
                          id: b.id,
                          status,
                        }).catch((err) => {
                          notify('error', err.message);
                          return null;
                        });
                        if (updated) {
                          setBookings((prev) =>
                            prev.map((x) => (x.id === b.id ? { ...x, status } : x))
                          );
                          notify('ok', 'Randevu durumu güncellendi.');
                        }
                      }}
                    >
                      <option value="pending">Bekliyor</option>
                      <option value="confirmed">Onaylandı</option>
                      <option value="cancelled">İptal</option>
                    </select>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB: INQUIRIES */}
        {activeTab === 'inquiries' && (
          <div className="admin-card">
            <h3>İletişim &amp; Referans Talepleri</h3>
            {inquiries.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Henüz mesaj yok. Ana sayfadaki iletişim veya referans formundan gelen talepler
                burada görünür.
              </p>
            ) : (
              <div className="admin-item-list">
                {inquiries.map((inq) => (
                  <div key={inq.id} className="admin-item-row">
                    <div className="admin-item-info">
                      <strong>
                        {inq.full_name} {inq.referral_mode ? '• (Referans %10)' : ''}
                      </strong>
                      <small>
                        {inq.email} {inq.company ? `• ${inq.company}` : ''}
                      </small>
                      <p style={{ color: 'var(--text-secondary)', marginTop: '0.35rem', fontSize: '0.86rem' }}>
                        {inq.message}
                      </p>
                    </div>
                    <select
                      className="dark-select"
                      style={{ width: '150px' }}
                      value={inq.status}
                      onChange={async (e) => {
                        const status = e.target.value as InquiryItem['status'];
                        const updated = await apiMutate('inquiries', 'PATCH', {
                          id: inq.id,
                          status,
                        }).catch((err) => {
                          notify('error', err.message);
                          return null;
                        });
                        if (updated) {
                          setInquiries((prev) =>
                            prev.map((x) => (x.id === inq.id ? { ...x, status } : x))
                          );
                          notify('ok', 'Talep durumu güncellendi.');
                        }
                      }}
                    >
                      <option value="new">Yeni</option>
                      <option value="contacted">Dönüş Yapıldı</option>
                      <option value="archived">Arşivlendi</option>
                    </select>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {toast && (
        <div className={`admin-toast ${toast.type === 'ok' ? 'is-ok' : 'is-error'}`}>
          {toast.text}
        </div>
      )}
    </div>
  );
}
