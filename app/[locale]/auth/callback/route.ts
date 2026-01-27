import { createClient } from '@/utils/supabase/server';
import { NextResponse } from 'next/server';

// Pastikan menggunakan "export async function GET"
export async function GET(request: Request, { params }: { params: { locale: string } }) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  
  // Ambil locale dari URL (misal: 'en' atau 'id')
  const locale = params.locale || 'en';

  if (code) {
    const supabase = await createClient();
    
    // Tukar code dari Google menjadi session
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      // Jika sukses, arahkan ke halaman utama atau dashboard
      return NextResponse.redirect(`${origin}/${locale}/dashboard`);
    }
  }

  // Jika gagal, arahkan kembali ke login dengan pesan error
  return NextResponse.redirect(`${origin}/${locale}/login?error=auth_failed`);
}