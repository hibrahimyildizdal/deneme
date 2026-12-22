import { NextResponse } from 'next/server';
import { getCmsBundle } from '@/lib/cms';

export const dynamic = 'force-dynamic';

export async function GET() {
  const bundle = await getCmsBundle();
  return NextResponse.json(bundle);
}
