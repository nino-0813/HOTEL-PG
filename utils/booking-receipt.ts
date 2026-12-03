import { trackBookingComplete } from './analytics';

const pendingKey = (attempt: string) => 'pg:pending:' + attempt;

export function rememberCheckout(attempt: string, sessionId: string) {
  try {
    sessionStorage.setItem(pendingKey(attempt), sessionId);
  } catch {
    // Guests can still pay when browser storage is unavailable.
  }
}

export async function reportBooking(attempt: string, oldSession: string | null, room: string, signal: AbortSignal) {
  const base = process.env.NEXT_PUBLIC_SAAS_API_BASE_URL?.trim().replace(/\/$/, '');
  if (!base || (!attempt && !oldSession)) return;
  let sessionId = oldSession;
  try {
    if (attempt) sessionId = sessionStorage.getItem(pendingKey(attempt));
  } catch {
    return;
  }
  if (!sessionId) return;
  for (const delay of [0, 1000, 2000, 4000, 8000, 15000, 30000]) {
    if (delay) await new Promise(resolve => setTimeout(resolve, delay));
    if (signal.aborted) return;
    const response = await fetch(base + '/api/public/booking-confirmation', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId }), cache: 'no-store', signal,
    }).catch(() => null);
    if (!response || response.status === 202 || response.status >= 500) continue;
    if (response.status !== 200) return;
    const receipt = await response.json();
    if (signal.aborted || !/^[a-f0-9]{32}$/.test(receipt.transactionId) ||
        !Number.isSafeInteger(receipt.value) || receipt.value <= 0 || receipt.currency !== 'JPY') return;
    const sent = 'pg:reported:' + receipt.transactionId;
    let storage: Storage;
    try {
      storage = window.localStorage;
      if (storage.getItem(sent)) return;
      storage.setItem(sent, '1');
    } catch {
      if (sessionStorage.getItem(sent)) return;
      sessionStorage.setItem(sent, '1');
    }
    trackBookingComplete(receipt.transactionId, room, receipt.value);
    if (attempt) sessionStorage.removeItem(pendingKey(attempt));
    return;
  }
}
