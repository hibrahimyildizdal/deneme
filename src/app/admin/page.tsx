import { redirect } from 'next/navigation';
import { getCmsBundle } from '@/lib/cms';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { AdminDashboardClient } from '@/components/admin/AdminDashboardClient';
import type { BookingItem, InquiryItem } from '@/types/cms';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const configured = isSupabaseConfigured();
  let userEmail: string | null = null;
  let bookings: BookingItem[] = [];
  let inquiries: InquiryItem[] = [];

  if (configured) {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        redirect('/admin/login');
      }

      userEmail = user.email ?? null;

      const [bookingsRes, inquiriesRes] = await Promise.all([
        supabase.from('bookings').select('*').order('created_at', { ascending: false }),
        supabase.from('inquiries').select('*').order('created_at', { ascending: false }),
      ]);

      bookings = (bookingsRes.data ?? []) as BookingItem[];
      inquiries = (inquiriesRes.data ?? []) as InquiryItem[];
    }
  }

  const bundle = await getCmsBundle({ includeInactive: true });

  return (
    <AdminDashboardClient
      initialData={bundle}
      initialBookings={bookings}
      initialInquiries={inquiries}
      userEmail={userEmail}
    />
  );
}
