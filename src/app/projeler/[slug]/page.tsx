import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { getCmsBundle, getProjectBySlug } from '@/lib/cms';

export const dynamic = 'force-dynamic';

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, bundle] = await Promise.all([
    getProjectBySlug(slug),
    getCmsBundle(),
  ]);

  if (!project) notFound();

  return (
    <main style={{ minHeight: '100vh', padding: '4rem var(--gutter) 6rem' }}>
      <div style={{ maxWidth: '1080px', marginInline: 'auto' }}>
        <Link href="/#projeler" className="btn-ghost" style={{ marginBottom: '2.5rem' }}>
          <ArrowLeft size={15} /> Projelere dön
        </Link>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', marginBottom: '1rem' }}>
          <span className="method-step-num">{project.index_label}</span>
          <span className="offer-category">{project.year}</span>
          <span className="offer-category">{project.disciplines}</span>
        </div>

        <h1 className="hero-title" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.75rem)' }}>
          {project.title}
        </h1>
        <p className="hero-subtitle">{project.summary}</p>

        {project.cover_image_url && (
          <div
            style={{
              borderRadius: '22px',
              overflow: 'hidden',
              border: '1px solid var(--border)',
              marginBlock: '2.5rem',
              aspectRatio: '16 / 9',
            }}
          >
            <img
              src={project.cover_image_url}
              alt={project.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        )}

        <div className="spotlight-card" style={{ padding: '2.5rem' }}>
          <h2 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>Vaka Analizi</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, whiteSpace: 'pre-line' }}>
            {project.case_study_body}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem', marginTop: '2rem' }}>
            {project.live_url && (
              <a href={project.live_url} target="_blank" rel="noreferrer" className="btn-gradient">
                Canlı Siteyi Aç <ArrowUpRight size={15} />
              </a>
            )}
            <Link href="/#iletisim" className="btn-white">
              Benzer bir proje konuşalım <ArrowUpRight size={15} />
            </Link>
            <Link href="/admin" className="btn-ghost">
              Panelde düzenle
            </Link>
          </div>
        </div>

        <div style={{ marginTop: '3rem', color: 'var(--text-muted)', fontSize: '0.84rem' }}>
          {bundle.settings.brand_name} — {bundle.settings.location_text}
        </div>
      </div>
    </main>
  );
}
