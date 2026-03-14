import { createServerClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

import type { NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get('code')

  // URL to redirect to after sign in process completes
  const response = NextResponse.redirect(requestUrl.origin + '/dashboard')

  if (code) {
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll: async () => (await cookies()).getAll().map((c) => ({ name: c.name, value: c.value })),
          setAll: (cookieList) => {
            cookieList.forEach((cookie) => {
              response.cookies.set(cookie.name, cookie.value, cookie.options as any)
            })
          },
        },
      }
    )
    await supabase.auth.exchangeCodeForSession(code)
  }

  return response
}
