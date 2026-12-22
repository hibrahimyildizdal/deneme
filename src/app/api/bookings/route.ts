import { NextResponse } from 'next/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const selectedDate = String(body.selected_date ?? '').trim();
    const selectedTime = String(body.selected_time ?? '').trim();

    if (!selectedDate || !selectedTime) {
      return NextResponse.json(
        { error: 'Lütfen tarih ve saat seçin.' },
        { status: 400 }
      );
    }

    const payload = {
      selected_date: selectedDate,
      selected_time: selectedTime,
      customer_name: String(body.customer_name ?? '').trim(),
      customer_email: String(body.customer_email ?? '').trim(),
      notes: String(body.notes ?? '').trim(),
      selected_offers: Array.isArray(body.selected_offers) ? body.selected_offers : [],
      total_estimate: Number(body.total_estimate ?? 0) || 0,
      status: 'pending',
    };

    if (!isSupabaseConfigured()) {
      return NextResponse.json({
        ok: true,
        mode: 'preview',
        message: 'Randevu talebiniz önizleme modunda alındı. Supabase bağlandığında otomatik kaydedilecektir.',
        data: { id: `booking-${Date.now()}`, ...payload, created_at: new Date().toISOString() },
      });
    }

    const supabase = await createSupabaseServerClient();
    if (!supabase) {
      return NextResponse.json({ error: 'Veritabanı bağlantısı kurulamadı.' }, { status: 500 });
    }

    const { data, error } = await supabase
      .from('bookings')
      .insert(payload)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      ok: true,
      mode: 'supabase',
      message: `${selectedDate} — ${selectedTime} için randevu talebiniz oluşturuldu.`,
      data,
    });
  } catch {
    return NextResponse.json({ error: 'Randevu işlenirken bir hata oluştu.' }, { status: 400 });
  }
}
