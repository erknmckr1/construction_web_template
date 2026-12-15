import { NextRequest, NextResponse } from 'next/server';

const attempts = new Map<string, { count: number; resetAt: number }>();

const escapeHtml = (value: string) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#039;');

export async function POST(request: NextRequest) {
  const apiKey = process.env.RESEND_API_KEY;
  const notificationEmail = process.env.CONTACT_NOTIFICATION_EMAIL;
  if (!apiKey || !notificationEmail) return new NextResponse(null, { status: 204 });

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const now = Date.now();
  const attempt = attempts.get(ip);
  if (attempt && attempt.resetAt > now && attempt.count >= 5) {
    return NextResponse.json({ error: 'Çok fazla istek.' }, { status: 429 });
  }
  attempts.set(ip, attempt && attempt.resetAt > now
    ? { ...attempt, count: attempt.count + 1 }
    : { count: 1, resetAt: now + 15 * 60 * 1000 });

  const body = await request.json() as Record<string, unknown>;
  const fields = ['full_name', 'email', 'phone', 'service_type', 'message'] as const;
  const data = Object.fromEntries(fields.map((field) => [field, String(body[field] || '').slice(0, field === 'message' ? 4000 : 300)]));
  if (!data.full_name || !data.email || !data.message) {
    return NextResponse.json({ error: 'Eksik alan.' }, { status: 400 });
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || 'Şahinlife Web <onboarding@resend.dev>',
      to: [notificationEmail],
      subject: `Yeni iletişim talebi: ${data.full_name}`,
      html: `<h2>Yeni iletişim talebi</h2><p><strong>Ad:</strong> ${escapeHtml(data.full_name)}</p><p><strong>E-posta:</strong> ${escapeHtml(data.email)}</p><p><strong>Telefon:</strong> ${escapeHtml(data.phone)}</p><p><strong>Hizmet:</strong> ${escapeHtml(data.service_type)}</p><p><strong>Mesaj:</strong><br>${escapeHtml(data.message).replaceAll('\n', '<br>')}</p>`,
    }),
  });

  if (!response.ok) return NextResponse.json({ error: 'Bildirim gönderilemedi.' }, { status: 502 });
  return NextResponse.json({ success: true });
}
