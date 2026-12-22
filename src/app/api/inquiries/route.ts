import { NextResponse } from 'next/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const fullName = String(body.full_name ?? '').trim();
    const email = String(body.email ?? '').trim();

    if (!fullName || !email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Lütfen geçerli bir ad soyad ve e-posta adresi girin.' },
        { status: 400 }
      );
    }

    const payload = {
      full_name: fullName,
      email,
      company: String(body.company ?? '').trim(),
      phone: String(body.phone ?? '').trim(),
      message: String(body.message ?? '').trim(),
      referral_mode: Boolean(body.referral_mode),
      selected_offers: Array.isArray(body.selected_offers) ? body.selected_offers : [],
      status: 'new',
    };

    if (!isSupabaseConfigured()) {
      return NextResponse.json({
        ok: true,
        mode: 'preview',
        message: 'Mesajınız önizleme modunda alındı. Supabase bağlandığında veritabanına kaydedilecektir.',
        data: { id: `preview-${Date.now()}`, ...payload, created_at: new Date().toISOString() },
      });
    }

    const supabase = await createSupabaseServerClient();
    if (!supabase) {
      return NextResponse.json({ error: 'Veritabanı bağlantısı kurulamadı.' }, { status: 500 });
    }

    const { data, error } = await supabase
      .from('inquiries')
      .insert(payload)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      ok: true,
      mode: 'supabase',
      message: 'Mesajınız başarıyla kaydedildi. En kısa sürede dönüş yapacağız.',
      data,
    });
  } catch {
    return NextResponse.json({ error: 'İstek işlenirken bir hata oluştu.' }, { status: 400 });
  }
}
