/**
 * サイトの正規URL・デフォルトの title / description / OGP 用の単一ソース
 * ステージング等では NEXT_PUBLIC_SITE_URL を上書き
 */
const FALLBACK_ORIGIN = 'https://www.hotelpg-innosima.com';

function parsePublicSiteOrigin(envValue: string | undefined): string {
  const raw = (envValue ?? FALLBACK_ORIGIN).trim();
  if (!raw) return FALLBACK_ORIGIN;
  try {
    const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    return new URL(withProtocol).origin;
  } catch {
    return FALLBACK_ORIGIN;
  }
}

/** 末尾スラッシュなしのオリジン（metadataBase・canonical 生成用）。無効な値でも落ちないよう正規化する */
export const SITE_ORIGIN = parsePublicSiteOrigin(process.env.NEXT_PUBLIC_SITE_URL);

/** Schema.org 等で従来どおりトレイリングスラッシュ付きで使うベースURL */
export const SITE_URL = `${SITE_ORIGIN}/`;

export const SITE_NAME = 'ホテルPG 因島';

export const DEFAULT_PAGE_TITLE = 'HOTEL PG 因島｜キッチン付き客室・しまなみ海道の宿';

export const DEFAULT_DESCRIPTION =
  'しまなみ海道・因島で、島で暮らすように泊まる。キッチン付きの客室、無料駐車場、自転車の預かりに対応。サイクリングや家族旅行の拠点に、自分のペースで過ごせる宿です。';

/** Next の file convention `/opengraph-image`（metadataBase と組み合わせて絶対URL化） */
export const DEFAULT_OG_IMAGE_PATH = '/opengraph-image';

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_ORIGIN}${normalized}`;
}
