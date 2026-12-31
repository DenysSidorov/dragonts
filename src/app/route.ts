import { cookies } from 'next/headers'
import { LANGUAGE_COOKIE, pickLocale } from '@/lib/locales'

/** The bare address leads to the reader's language. Addresses with a language never redirect. */
export async function GET(request: Request) {
  const locale = pickLocale((await cookies()).get(LANGUAGE_COOKIE)?.value, request.headers.get('accept-language'))
  return new Response(null, {
    status: 307,
    headers: { location: `/${locale}${new URL(request.url).search}`, vary: 'accept-language, cookie', 'cache-control': 'private, no-store' },
  })
}
