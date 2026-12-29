import { after, NextRequest, NextResponse } from 'next/server';
import { supabaseServer } from '../../../lib/supabase/server';
import { verifyTurnstile } from '../../../lib/turnstile';

const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const EMAIL_PATTERN = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/;
const SUCCESS_MESSAGE = 'Talebiniz alındı. En kısa sürede sizinle iletişime geçeceğiz.';
const FAILURE_MESSAGE = 'Talebiniz şu anda gönderilemedi. Lütfen tekrar deneyin veya bizi telefonla arayın.';

// Sunucu örneği başına tutulur; temel bir spam freni sağlar.
const attempts = new Map<string, { count: number; resetAt: number }>();

interface ContactPayload {
  full_name: string;
  email: string;
  phone: string;
  service_type: string;
  message: string;
}

const reply = (status: number, success: boolean, message: string) =>
  NextResponse.json({ success, message }, { status });

const escapeHtml = (value: string) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#039;');

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  for (const [key, value] of attempts) {
    if (value.resetAt <= now) attempts.delete(key);
  }
  const attempt = attempts.get(ip);
  if (!attempt) {
    attempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  attempt.count += 1;
  return attempt.count > MAX_ATTEMPTS;
}

async function sendNotification(data: ContactPayload): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_NOTIFICATION_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.warn('[iletişim] E-posta ayarları eksik; talep kaydedildi, bildirim gönderilmedi.');
    return;
  }

  const rows = [
    ['Ad', data.full_name],
    ['E-posta', data.email],
    ['Telefon', data.phone || '-'],
    ['Hizmet', data.service_type],
  ];

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `Yeni iletişim talebi: ${data.full_name}`,
        html: `<h2>Yeni iletişim talebi</h2>${rows
          .map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`)
          .join('')}<p><strong>Mesaj:</strong><br>${escapeHtml(data.message).replaceAll('\n', '<br>')}</p>`,
        text: `${rows.map(([label, value]) => `${label}: ${value}`).join('\n')}\n\nMesaj:\n${data.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error('[iletişim] Bildirim gönderilemedi:', response.status, await response.text());
    }
  } catch (error) {
    console.error('[iletişim] Bildirim gönderilemedi:', error);
  }
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Geçersiz gövde');
    body = parsed as Record<string, unknown>;
  } catch {
    return reply(400, false, 'Geçersiz istek.');
  }

  // Tuzak alan: ziyaretçiler görmez, yalnızca botlar doldurur.
  if (body.website) return reply(200, true, SUCCESS_MESSAGE);

  const text = (key: string) => (typeof body[key] === 'string' ? (body[key] as string).trim() : '');
  const line = (key: string) => text(key).replace(/\s+/g, ' ');
  const data: ContactPayload = {
    full_name: line('full_name'),
    email: line('email'),
    phone: line('phone'),
    service_type: line('service_type'),
    message: text('message'),
  };

  if (!data.full_name || !data.email || !data.service_type || !data.message) {
    return reply(400, false, 'Lütfen zorunlu alanları doldurun.');
  }
  if (!EMAIL_PATTERN.test(data.email)) {
    return reply(400, false, 'Lütfen geçerli bir e-posta adresi girin.');
  }
  // Sınırlar contact_requests tablosundaki kolon uzunluklarıyla uyumludur.
  if (
    data.full_name.length > 200 || data.email.length > 200 || data.phone.length > 50
    || data.service_type.length > 100 || data.message.length > 4000
  ) {
    return reply(400, false, 'Girdiğiniz bilgiler çok uzun. Lütfen kısaltıp tekrar deneyin.');
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (isRateLimited(ip)) {
    return reply(429, false, 'Çok fazla talep gönderdiniz. Lütfen bir süre sonra tekrar deneyin.');
  }

  if (!(await verifyTurnstile(body.turnstile_token, 'contact', ip === 'unknown' ? undefined : ip))) {
    return reply(403, false, 'Güvenlik doğrulaması tamamlanamadı. Lütfen tekrar deneyin veya bizi telefonla arayın.');
  }

  if (!supabaseServer) {
    console.error('[iletişim] Supabase ayarları eksik; talep kaydedilemedi.');
    return reply(503, false, FAILURE_MESSAGE);
  }

  const { error } = await supabaseServer.from('contact_requests').insert([data]);
  if (error) {
    console.error('[iletişim] Talep kaydedilemedi:', error.code, error.message);
    return reply(502, false, FAILURE_MESSAGE);
  }

  // Yanıtı bekletmeden, ziyaretçi sayfayı kapatsa bile çalışır.
  after(() => sendNotification(data));
  return reply(200, true, SUCCESS_MESSAGE);
}
