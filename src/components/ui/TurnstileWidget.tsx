'use client';

import { useEffect, useRef } from 'react';
import Script from 'next/script';

interface TurnstileApi {
  render: (container: HTMLElement, options: Record<string, unknown>) => string;
  remove: (widgetId: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '';

interface TurnstileWidgetProps {
  action: string;
  onToken: (token: string) => void;
}

/** Jetonlar tek kullanımlıktır; her gönderimden sonra `key` değiştirilerek yenilenmelidir. */
export default function TurnstileWidget({ action, onToken }: TurnstileWidgetProps) {
  const container = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);

  useEffect(() => () => {
    if (widgetId.current !== null) window.turnstile?.remove(widgetId.current);
    widgetId.current = null;
  }, []);

  if (!TURNSTILE_SITE_KEY) return null;

  const render = () => {
    if (!container.current || widgetId.current !== null || !window.turnstile) return;
    widgetId.current = window.turnstile.render(container.current, {
      sitekey: TURNSTILE_SITE_KEY,
      action,
      language: 'tr',
      callback: onToken,
      'expired-callback': () => onToken(''),
      'error-callback': () => onToken(''),
    });
  };

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={render}
      />
      <div ref={container} />
    </>
  );
}
