/** Where to go after signing in: the page the person was trying to open, if it
 *  is one of our own signed-in pages, otherwise the fallback. */
export function safeAppPath(callbackUrl: string | null, origin: string, fallback: string): string {
  if (!callbackUrl) return fallback
  try {
    const url = new URL(callbackUrl, origin)
    if (url.origin !== origin) return fallback
    if (!url.pathname.startsWith('/app/') || url.pathname.startsWith('/app/auth/')) return fallback
    return url.pathname + url.search
  } catch {
    return fallback
  }
}
