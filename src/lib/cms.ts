import {
  DEFAULT_CLIENT_LOGOS,
  DEFAULT_CUSTOM_SECTIONS,
  DEFAULT_METHOD_STEPS,
  DEFAULT_OFFERS,
  DEFAULT_PROJECTS,
  DEFAULT_SETTINGS,
  DEFAULT_TEAM_MEMBERS,
  DEFAULT_TESTIMONIALS,
} from './default-data';
import { isSupabaseConfigured } from './supabase/config';
import { createSupabaseServerClient } from './supabase/server';
import type { CmsBundle, ProjectItem } from '@/types/cms';

export async function getCmsBundle(options?: {
  includeInactive?: boolean;
}): Promise<CmsBundle> {
  const configured = isSupabaseConfigured();
  const includeInactive = options?.includeInactive ?? false;

  if (!configured) {
    return {
      settings: DEFAULT_SETTINGS,
      clientLogos: DEFAULT_CLIENT_LOGOS,
      projects: DEFAULT_PROJECTS,
      offers: DEFAULT_OFFERS,
      methodSteps: DEFAULT_METHOD_STEPS,
      teamMembers: DEFAULT_TEAM_MEMBERS,
      testimonials: DEFAULT_TESTIMONIALS,
      customSections: DEFAULT_CUSTOM_SECTIONS,
      supabaseConfigured: false,
    };
  }

  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) {
      throw new Error('Supabase client could not be initialized');
    }

    const activeFilter = <T extends { eq: (col: string, val: boolean) => T }>(
      query: T
    ): T => (includeInactive ? query : query.eq('is_active', true));

    const [
      settingsRes,
      logosRes,
      projectsRes,
      offersRes,
      methodRes,
      teamRes,
      testimonialsRes,
      sectionsRes,
    ] = await Promise.all([
      supabase.from('site_settings').select('*').eq('id', 1).maybeSingle(),
      activeFilter(
        supabase.from('client_logos').select('*').order('sort_order', { ascending: true })
      ),
      activeFilter(
        supabase.from('projects').select('*').order('sort_order', { ascending: true })
      ),
      activeFilter(
        supabase.from('offers').select('*').order('sort_order', { ascending: true })
      ),
      activeFilter(
        supabase.from('method_steps').select('*').order('sort_order', { ascending: true })
      ),
      activeFilter(
        supabase.from('team_members').select('*').order('sort_order', { ascending: true })
      ),
      activeFilter(
        supabase.from('testimonials').select('*').order('sort_order', { ascending: true })
      ),
      activeFilter(
        supabase.from('custom_sections').select('*').order('sort_order', { ascending: true })
      ),
    ]);

    return {
      settings: settingsRes.data
        ? { ...DEFAULT_SETTINGS, ...settingsRes.data }
        : DEFAULT_SETTINGS,
      clientLogos: logosRes.data?.length ? logosRes.data : DEFAULT_CLIENT_LOGOS,
      projects: projectsRes.data?.length ? projectsRes.data : DEFAULT_PROJECTS,
      offers: offersRes.data?.length ? offersRes.data : DEFAULT_OFFERS,
      methodSteps: methodRes.data?.length ? methodRes.data : DEFAULT_METHOD_STEPS,
      teamMembers: teamRes.data?.length ? teamRes.data : DEFAULT_TEAM_MEMBERS,
      testimonials: testimonialsRes.data?.length
        ? testimonialsRes.data
        : DEFAULT_TESTIMONIALS,
      customSections: sectionsRes.data?.length
        ? sectionsRes.data
        : DEFAULT_CUSTOM_SECTIONS,
      supabaseConfigured: true,
    };
  } catch (err) {
    console.error('[CMS] Supabase okuma hatası, varsayılan veriler kullanılıyor:', err);
    return {
      settings: DEFAULT_SETTINGS,
      clientLogos: DEFAULT_CLIENT_LOGOS,
      projects: DEFAULT_PROJECTS,
      offers: DEFAULT_OFFERS,
      methodSteps: DEFAULT_METHOD_STEPS,
      teamMembers: DEFAULT_TEAM_MEMBERS,
      testimonials: DEFAULT_TESTIMONIALS,
      customSections: DEFAULT_CUSTOM_SECTIONS,
      supabaseConfigured: configured,
    };
  }
}

export async function getProjectBySlug(slug: string): Promise<ProjectItem | null> {
  const bundle = await getCmsBundle();
  return bundle.projects.find((p) => p.slug === slug) ?? null;
}
