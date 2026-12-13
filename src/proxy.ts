import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { SUPABASE_KEY, SUPABASE_URL, isSupabaseConfigured } from '@/lib/supabase/config';

/** Pages that need someone signed in. Each page also checks the account's role itself. */
const PRIVATE_PATHS = ['/account', '/dashboard', '/admin'];

/**
 * Keeps the Supabase login fresh on every page load, and sends signed-out
 * visitors from private pages to the login page.
 */
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const isPrivate = PRIVATE_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`));

  if (!isSupabaseConfigured) {
    if (!isPrivate) return NextResponse.next();
    const url = request.nextUrl.clone();
    url.pathname = '/login';
    url.search = '';
    return NextResponse.redirect(url);
  }

  let response = NextResponse.next({ request });
  const supabase = createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        Object.entries(headers ?? {}).forEach(([key, value]) => response.headers.set(key, value));
      },
    },
  });

  // Refreshes the session if it has expired. Must run before anything else reads it.
  const { data } = await supabase.auth.getClaims();

  if (isPrivate && !data?.claims) {
    const url = request.nextUrl.clone();
    url.pathname = '/login';
    url.search = `?next=${encodeURIComponent(pathname + search)}`;
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  // Skip static files and images; everything else gets a fresh session.
  matcher: ['/((?!_next/static|_next/image|favicon.ico|photo/|try-on/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|mp4|html)$).*)'],
};
