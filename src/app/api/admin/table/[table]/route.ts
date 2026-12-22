import { NextResponse } from 'next/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import type { CmsTableName } from '@/types/cms';

const ALLOWED_TABLES = new Set<CmsTableName>([
  'client_logos',
  'projects',
  'offers',
  'method_steps',
  'team_members',
  'testimonials',
  'custom_sections',
  'bookings',
  'inquiries',
]);

async function requireAdmin() {
  if (!isSupabaseConfigured()) {
    return {
      error: NextResponse.json(
        { error: 'Supabase bağlantısı henüz yapılmadı.' },
        { status: 503 }
      ),
      supabase: null,
    };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return {
      error: NextResponse.json({ error: 'Supabase başlatılamadı.' }, { status: 500 }),
      supabase: null,
    };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      error: NextResponse.json({ error: 'Yetkisiz erişim.' }, { status: 401 }),
      supabase: null,
    };
  }

  return { error: null, supabase };
}

function validateTable(raw: string): CmsTableName | null {
  return ALLOWED_TABLES.has(raw as CmsTableName) ? (raw as CmsTableName) : null;
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ table: string }> }
) {
  const { table: raw } = await context.params;
  const table = validateTable(raw);
  if (!table) {
    return NextResponse.json({ error: 'Geçersiz tablo adı.' }, { status: 400 });
  }

  const { error, supabase } = await requireAdmin();
  if (error || !supabase) return error;

  const orderCol = table === 'bookings' || table === 'inquiries' ? 'created_at' : 'sort_order';
  const ascending = !(table === 'bookings' || table === 'inquiries');

  const { data, error: dbErr } = await supabase
    .from(table)
    .select('*')
    .order(orderCol, { ascending });

  if (dbErr) {
    return NextResponse.json({ error: dbErr.message }, { status: 500 });
  }

  return NextResponse.json({ data });
}

export async function POST(
  req: Request,
  context: { params: Promise<{ table: string }> }
) {
  const { table: raw } = await context.params;
  const table = validateTable(raw);
  if (!table) {
    return NextResponse.json({ error: 'Geçersiz tablo adı.' }, { status: 400 });
  }

  const { error, supabase } = await requireAdmin();
  if (error || !supabase) return error;

  const body = await req.json();
  const { id: _id, created_at: _c, updated_at: _u, ...fields } = body;

  const { data, error: dbErr } = await supabase.from(table).insert(fields).select().single();
  if (dbErr) {
    return NextResponse.json({ error: dbErr.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true, data });
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ table: string }> }
) {
  const { table: raw } = await context.params;
  const table = validateTable(raw);
  if (!table) {
    return NextResponse.json({ error: 'Geçersiz tablo adı.' }, { status: 400 });
  }

  const { error, supabase } = await requireAdmin();
  if (error || !supabase) return error;

  const body = await req.json();
  const { id, created_at: _c, updated_at: _u, ...fields } = body;
  if (!id) {
    return NextResponse.json({ error: 'Güncelleme için id zorunludur.' }, { status: 400 });
  }

  const { data, error: dbErr } = await supabase
    .from(table)
    .update(fields)
    .eq('id', id)
    .select()
    .single();

  if (dbErr) {
    return NextResponse.json({ error: dbErr.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true, data });
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ table: string }> }
) {
  const { table: raw } = await context.params;
  const table = validateTable(raw);
  if (!table) {
    return NextResponse.json({ error: 'Geçersiz tablo adı.' }, { status: 400 });
  }

  const { error, supabase } = await requireAdmin();
  if (error || !supabase) return error;

  const url = new URL(req.url);
  const id = url.searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'Silmek için id parametresi zorunludur.' }, { status: 400 });
  }

  const { error: dbErr } = await supabase.from(table).delete().eq('id', id);
  if (dbErr) {
    return NextResponse.json({ error: dbErr.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
