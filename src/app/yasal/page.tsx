import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getCmsBundle } from '@/lib/cms';

export const dynamic = 'force-dynamic';

export default async function LegalPage() {
  const { customSections, settings } = await getCmsBundle();
  const legal = customSections.find((s) => s.section_key === 'legal-notice');

  return (
    <main style={{ minHeight: '100vh', padding: '4rem var(--gutter) 6rem' }}>
      <div style={{ maxWidth: '820px', marginInline: 'auto' }}>
        <Link href="/" className="btn-ghost" style={{ marginBottom: '2rem' }}>
          <ArrowLeft size={15} /> Ana sayfaya dön
        </Link>
        <h1 className="section-heading" style={{ marginBottom: '1rem' }}>
          {legal?.title ?? 'Yasal Bildirim'}
        </h1>
        <p style={{ color: 'var(--grad-peach)', marginBottom: '2rem' }}>
          {legal?.subtitle ?? settings.brand_name}
        </p>
        <div className="spotlight-card" style={{ padding: '2.25rem' }}>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, whiteSpace: 'pre-line' }}>
            {legal?.body ?? 'Yasal metin yönetim panelindeki Özel Bölümler alanından güncellenebilir.'}
          </p>
        </div>
      </div>
    </main>
  );
}
