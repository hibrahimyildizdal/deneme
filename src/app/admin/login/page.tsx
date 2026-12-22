import { isSupabaseConfigured } from '@/lib/supabase/config';
import { AdminLoginClient } from '@/components/admin/AdminLoginClient';

export const dynamic = 'force-dynamic';

export default function AdminLoginPage() {
  return <AdminLoginClient supabaseConfigured={isSupabaseConfigured()} />;
}
