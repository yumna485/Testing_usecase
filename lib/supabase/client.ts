import { createBrowserClient, isBrowser } from '@supabase/ssr'

export function createClient() {
  if (isBrowser()) {
    return createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
    )
  }

  throw new Error('createClient is for browser use only. Use createServerClient for server components.')
}