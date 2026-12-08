// Cấu hình chung của site. Sửa ở đây (hoặc qua /admin → "Cấu hình site").
import settings from './data/settings.json';

// Bật/tắt toàn bộ mục Truyện (menu, trang truyện/chương/thể loại, sitemap, RSS). Tắt = các URL truyện trả 404.
export const STORIES_ENABLED = Boolean(settings.storiesEnabled);

export const SITE = {
  name: settings.name,
  tagline: STORIES_ENABLED ? settings.tagline : 'Latest entertainment and celebrity news',
  description: STORIES_ENABLED
    ? settings.description
    : `${settings.name} covers the latest entertainment and celebrity news — music, film, TV and the stars behind the headlines.`,
  // URL thật khi deploy. Dùng cho canonical, sitemap, OG.
  url: import.meta.env.PUBLIC_SITE_URL || settings.url,
  locale: settings.locale,
  lang: settings.lang,
  twitter: settings.twitter,
  // Analytics & quảng cáo: để trống = tắt.
  gaId: settings.gaId,
  adsenseClient: settings.adsenseClient,
  adSlots: settings.adSlots as Record<'top' | 'inContent' | 'bottom' | 'sidebar', string>,
  // Số đoạn văn trước quảng cáo trong bài
  inContentAdAfterParagraph: settings.inContentAdAfterParagraph,
  web3formsKey: settings.web3formsKey,
  storiesPerPage: 12,
};

const storiesOnly = (items: { href: string; label: string }[]) =>
  items.filter((i) => STORIES_ENABLED || i.href !== '/stories/');

export const NAV = storiesOnly([
  { href: '/', label: 'News' },
  { href: '/stories/', label: 'Stories' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
]);

export const FOOTER_NAV = storiesOnly([
  { href: '/stories/', label: 'Stories' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
  { href: '/privacy/', label: 'Privacy Policy' },
  { href: '/terms/', label: 'Terms' },
  { href: '/dmca/', label: 'DMCA' },
  { href: '/rss.xml', label: 'RSS' },
]);
