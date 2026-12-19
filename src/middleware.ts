import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  const host = (request.headers.get('host') || '').toLowerCase();
  const pathname = request.nextUrl.pathname;

  // O portal do aluno vivia em `aluno.matematica.top` e foi retirado. Quem ainda
  // tiver o endereço guardado vai para a página inicial do site.
  if (host.startsWith('aluno.')) {
    return NextResponse.redirect('https://matematica.top/');
  }

  // Agentes de IA que pedem Markdown (`Accept: text/markdown`) recebem a versão
  // em Markdown da página, no mesmo endereço. Os browsers pedem HTML e não
  // passam por aqui.
  const accept = request.headers.get('accept') || '';
  if (
    accept.includes('text/markdown') &&
    !pathname.startsWith('/md') &&
    !pathname.startsWith('/api') &&
    !pathname.startsWith('/_next') &&
    !pathname.includes('.')
  ) {
    return NextResponse.rewrite(new URL(`/md${pathname === '/' ? '' : pathname}`, request.url));
  }

  const makeResponse = () => NextResponse.next({ request: { headers: request.headers } });

  let response = makeResponse();

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key || url === 'your_supabase_url_here') {
    return response;
  }

  const supabase = createServerClient(url, key, {
    cookies: {
      get(name: string) {
        return request.cookies.get(name)?.value;
      },
      set(name: string, value: string, options: any) {
        request.cookies.set({ name, value, ...options });
        response = makeResponse();
        response.cookies.set({ name, value, ...options });
      },
      remove(name: string, options: any) {
        request.cookies.set({ name, value: '', ...options });
        response = makeResponse();
        response.cookies.set({ name, value: '', ...options });
      },
    },
  });

  // Mantém a sessão Supabase fresca.
  const { data: authData } = await supabase.auth.getUser();

  // Guarda do `/admin`. As páginas também verificam no browser e os dados estão
  // protegidos por RLS e pelas rotas `/api/admin`; isto evita servir a página a
  // quem não é admin.
  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    let destino: URL | null = null;
    if (!authData.user) {
      destino = new URL('/login', request.url);
      destino.searchParams.set('next', pathname);
    } else {
      const { data: profile } = await supabase
        .from('profiles')
        .select('is_admin')
        .eq('id', authData.user.id)
        .maybeSingle();
      if (!profile?.is_admin) destino = new URL('/', request.url);
    }

    if (destino) {
      const redirect = NextResponse.redirect(destino);
      // Leva os cookies de sessão renovados acima, para não perder o login.
      response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
      return redirect;
    }
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
