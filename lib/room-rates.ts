/** checkout roomKey → SaaS 公開API の施設・部屋タイプ（未対応キーは null） */
export function saasRoomForKey(roomKey: string): { propertyCode: string; roomType: string } | null {
  switch (roomKey) {
    case 'pg1':
      return { propertyCode: 'PG1', roomType: 'standard' };
    case 'pg2_single':
      return { propertyCode: 'PG2', roomType: 'single' };
    case 'pg2_family':
      return { propertyCode: 'PG2', roomType: 'family' };
    case 'pg3_three':
      return { propertyCode: 'PG3', roomType: 'washitsu_modern_3' };
    case 'pg3_four':
      return { propertyCode: 'PG3', roomType: 'washitsu_modern_4' };
    case 'pg3_maisonette':
      return { propertyCode: 'PG3', roomType: 'maisonette_6' };
    default:
      return null;
  }
}

export type RoomBaseRate = {
  weekday: number;
  friday: number;
  saturday: number;
  includedGuests: number;
  extraGuestFee: number;
};

type ApiRow = {
  property_code: string;
  room_type: string;
  weekday_price: number;
  friday_price: number;
  saturday_price: number;
  included_guests: number;
  extra_guest_fee: number;
};

const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && v >= 0;

/**
 * HotelPG Operations の「料金管理」で設定した基本料金（期間限定料金は含まない）。
 * 取得できないときは null（呼び出し側で固定の目安を表示する）。
 */
export async function fetchRoomBaseRate(roomKey: string): Promise<RoomBaseRate | null> {
  const target = saasRoomForKey(roomKey);
  const base = process.env.NEXT_PUBLIC_SAAS_API_BASE_URL?.trim().replace(/\/$/, '');
  if (!target || !base) return null;
  try {
    const res = await fetch(`${base}/api/public/room-rates`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { rates?: ApiRow[] };
    const row = json.rates?.find(
      (r) => r.property_code === target.propertyCode && r.room_type === target.roomType,
    );
    if (
      !row ||
      ![row.weekday_price, row.friday_price, row.saturday_price, row.included_guests, row.extra_guest_fee].every(isNum)
    ) {
      return null;
    }
    return {
      weekday: row.weekday_price,
      friday: row.friday_price,
      saturday: row.saturday_price,
      includedGuests: row.included_guests,
      extraGuestFee: row.extra_guest_fee,
    };
  } catch {
    return null;
  }
}
