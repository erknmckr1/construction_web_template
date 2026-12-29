const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const DEFAULT_HOSTNAMES = 'sahinlifeinsaat.com,www.sahinlifeinsaat.com';

function allowedHostnames(): Set<string> {
  const names = (process.env.TURNSTILE_HOSTNAMES || DEFAULT_HOSTNAMES)
    .split(',')
    .map((name) => name.trim())
    .filter(Boolean);
  if (process.env.NODE_ENV !== 'production') names.push('localhost', '127.0.0.1');
  return new Set(names);
}

/** Turnstile jetonunu Cloudflare'e doğrulatır. Doğrulama yapılamazsa istek reddedilir. */
export async function verifyTurnstile(token: unknown, action: string, ip?: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET;
  if (!secret) {
    console.warn('[turnstile] TURNSTILE_SECRET tanımlı değil; bot kontrolü atlandı.');
    return true;
  }
  if (typeof token !== 'string' || !token || token.length > 2048) return false;

  try {
    const response = await fetch(VERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token, ...(ip ? { remoteip: ip } : {}) }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`siteverify ${response.status}`);
    const result = (await response.json()) as {
      success?: boolean;
      action?: string;
      hostname?: string;
      'error-codes'?: string[];
    };
    const valid = result.success === true
      && result.action === action
      && allowedHostnames().has(result.hostname || '');
    if (!valid) {
      console.warn('[turnstile] Reddedildi:', result['error-codes'], result.action, result.hostname);
    }
    return valid;
  } catch (error) {
    console.error('[turnstile] Doğrulama yapılamadı:', error);
    return false;
  }
}
