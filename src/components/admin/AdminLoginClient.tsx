'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Lock } from 'lucide-react';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';
import './admin.css';

export function AdminLoginClient({ supabaseConfigured }: { supabaseConfigured: boolean }) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      if (!supabase) {
        setError('Supabase ortam değişkenleri henüz tanımlanmadı.');
        return;
      }
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (authError) {
        setError(authError.message);
        return;
      }
      router.push('/admin');
      router.refresh();
    } catch {
      setError('Giriş yapılırken beklenmeyen bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        background:
          'radial-gradient(circle at top right, rgba(255,106,26,0.14), transparent 40%), var(--bg)',
      }}
    >
      <div className="admin-card" style={{ width: 'min(440px, 100%)', padding: '2.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
          <Lock size={18} color="#ff6a1a" />
          <strong style={{ fontSize: '1.2rem' }}>Yönetim Paneli Girişi</strong>
        </div>

        {!supabaseConfigured ? (
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.65 }}>
              Supabase bağlantısı henüz yapılmadığı için kimlik doğrulama aktif değil.{' '}
              <code>.env.local</code> (veya Vercel Environment Variables) içine{' '}
              <code>NEXT_PUBLIC_SUPABASE_URL</code> ve{' '}
              <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> değerlerini eklediğinizde bu
              ekran üzerinden güvenle giriş yapabilirsiniz.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
              <Link href="/admin" className="btn-gradient">
                Önizleme Paneline Git
              </Link>
              <Link href="/" className="btn-ghost">
                <ArrowLeft size={14} /> Vitrin
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleLogin}>
            <div className="field-group">
              <label htmlFor="admin-email">E-posta</label>
              <input
                id="admin-email"
                type="email"
                required
                className="dark-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@sirket.com"
              />
            </div>

            <div className="field-group">
              <label htmlFor="admin-password">Parola</label>
              <input
                id="admin-password"
                type="password"
                required
                className="dark-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>

            {error && (
              <p style={{ color: '#fb7185', fontSize: '0.84rem', marginBottom: '0.9rem' }}>
                {error}
              </p>
            )}

            <button
              type="submit"
              className="btn-gradient"
              style={{ width: '100%' }}
              disabled={loading}
            >
              {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
            </button>

            <div style={{ marginTop: '1.25rem', textAlign: 'center' }}>
              <Link href="/" className="btn-ghost" style={{ width: '100%' }}>
                <ArrowLeft size={14} /> Ana vitrine dön
              </Link>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
