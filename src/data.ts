// 全站内容：作品、联系方式、社交账号。界面文案和「关于我」简介在 i18n.ts（简介里的数字跟着这里的作品列表走）。
// 要翻译的字段写成 { zh, en }。

import portrait from './assets/portrait.jpg';

export type Lang = 'zh' | 'en';
type L = Record<Lang, string>;

export const profile = {
  name: 'Riffael',
  role: { zh: '一人公司 · Build in Public', en: 'One-person company · Build in Public' } as L,
  photo: portrait,
};

export const contact = {
  email: 'riffael@riffael.com',
  wechat: 'riffmel',
  wechatQr: '/wechat-qr.jpg',
};

// qr：带二维码的账号，点一下弹出二维码（抖音、微信这类网页上点链接不方便的）
const douyin: L = { zh: '抖音', en: 'Douyin' };
export const socials: { name: L; handle: string; href: string; qr?: string; bio?: L }[] = [
  { name: { zh: 'X', en: 'X' }, handle: '@tujiao', href: 'https://x.com/tujiao' },
  { name: { zh: 'GitHub', en: 'GitHub' }, handle: '@arden', href: 'https://github.com/arden' },
  { name: douyin, handle: 'nostr', href: 'https://www.douyin.com/user/MS4wLjABAAAAeIjzoTDHDNIqqJ7B1OBK1WsE7tBiWFhzlVEViwsn7p8', qr: '/douyin-nostr.jpg', bio: { zh: '探索 AI（落地 & 变现）解决方案', en: 'Exploring AI solutions that ship and pay' } },
  { name: douyin, handle: 'riffary', href: 'https://www.douyin.com/user/MS4wLjABAAAA75QJihd3VjaoLYBVVrlkSMxaWu3Gr7PcvSG4n8KdhD79H2uupHAjSTql2kSST5tP', qr: '/douyin-riffary.jpg', bio: { zh: '一人公司 · Build in Public', en: 'One-person company · Build in Public' } },
];

export type Work = {
  name: string;
  domain: string;
  /** 一句话：它帮谁做成什么 */
  line: L;
  /** 上线月份 */
  since: string;
  group: 'image' | 'dev' | 'other';
  /** 挂到首屏绳子上 */
  hang?: boolean;
};

export const works: Work[] = [
  { name: 'Picfork', domain: 'www.picfork.com', line: { zh: '把照片做成故事书、日历、婚礼文具和生日套装，先免费预览', en: 'Turns photos into story books, calendars, wedding stationery and birthday kits, with a free preview' }, since: '2026.09', group: 'image', hang: true },
  { name: 'ShotImg', domain: 'www.shotimg.com', line: { zh: '一张商品图生成 10 张电商主图和场景图，导出给 10 个平台', en: 'One product photo becomes 10 listing images, exported for 10 marketplaces' }, since: '2026.10', group: 'image', hang: true },
  { name: 'EmoImg', domain: 'emoimg.com', line: { zh: '一张照片做出 24 张像你家猫狗或你自己的动态表情包', en: '24 animated stickers from one photo that look like your cat, your dog or you' }, since: '2026.11', group: 'image', hang: true },
  { name: 'VowImg', domain: 'vowimg.com', line: { zh: '用 2–3 张合照画出整套婚礼请柬、迎宾牌和座位图', en: 'A matching wedding invitation suite, welcome sign and seating chart, drawn from 2–3 photos' }, since: '2026.11', group: 'image' },
  { name: 'HairImg', domain: 'hairimg.com', line: { zh: '读一张正脸照，挑出三款适合你的发型，再让你看到自己剪了的样子', en: 'Reads one front-facing photo, picks three cuts that suit you, then shows you wearing each' }, since: '2026.11', group: 'image' },
  { name: 'MenuImg', domain: 'menuimg.com', line: { zh: '用店里自己拍的菜品照做菜单海报，菜还是原来那道菜', en: 'Menu posters from your own dish photos, with the dish kept exactly as photographed' }, since: '2026.10', group: 'image', hang: true },
  { name: 'WeeImg', domain: 'weeimg.com', line: { zh: '浏览器里压缩 PNG、JPEG、WebP，不上传、不注册、不限量', en: 'Compresses PNG, JPEG and WebP in the browser: no upload, no sign-up, no limits' }, since: '2026.10', group: 'image' },
  { name: 'apiaiapi', domain: 'www.apiaiapi.com', line: { zh: '兼容 OpenAI 的 GPT Image 接口，每张 $0.02，失败退款', en: 'OpenAI-compatible GPT Image API at $0.02 per image, failed calls refunded' }, since: '2026.11', group: 'dev', hang: true },
  { name: 'Mika', domain: 'wenling.app', line: { zh: 'Ozon 跨境卖家的桌面工作台：1688、淘宝货源一键变成可发布的俄语商品卡，利润和风险一屏看完', en: 'Desktop cockpit for Ozon sellers: turns 1688 and Taobao listings into ready-to-publish Russian product cards, with profit and risk on one screen' }, since: '2026.08', group: 'dev' },
  { name: 'Toogeo', domain: 'toogeo.com', line: { zh: '给建站公司的白标 AI 建站平台：每个线索一个提案站，AI 起草改稿和回复', en: 'White-label AI website builder for web agencies: a pitch site for every lead, with AI drafting the edits and replies' }, since: '2026.10', group: 'dev', hang: true },
  { name: 'ClassPaper', domain: 'theclasspaper.com', line: { zh: '用学校自己的字体生成免费练字、描名字、拼写和算术练习纸', en: 'Free handwriting, name tracing, spelling and maths worksheets in your school’s own handwriting style' }, since: '2026.08', group: 'other' },
  { name: 'MyPalmSays', domain: 'mypalmsays.com', line: { zh: '拍一张手掌，在你自己的手上描出掌纹，按传统手相解读（娱乐）', en: 'An AI palm reading from one photo, with the lines traced on your own hand (for entertainment)' }, since: '2026.11', group: 'other' },
];

export const groups: { id: Work['group']; title: L; note: L }[] = [
  { id: 'image', title: { zh: 'AI 图像工具', en: 'AI image tools' }, note: { zh: '一张照片，变成用得上的东西', en: 'One photo, turned into something you can use' } },
  { id: 'dev', title: { zh: '给开发者和商家', en: 'For developers and merchants' }, note: { zh: '帮别人做生意的工具', en: 'Tools that help others run a business' } },
  { id: 'other', title: { zh: '其他', en: 'Other' }, note: { zh: '教育和娱乐', en: 'Education and fun' } },
];

// 从最早到最晚上线的月份，以及中间跨了几个月（含首尾）
const dates = works.map((w) => w.since).filter(Boolean).sort();
const ym = (d: string) => d.split('.').map(Number) as [number, number];
const [[y0, m0], [y1, m1]] = [ym(dates[0]!), ym(dates.at(-1)!)];
export const span = { y0, m0, y1, m1, months: (y1 - y0) * 12 + m1 - m0 + 1 };

// 截图放在 src/assets/works，构建时 Astro 压成 WebP、按显示尺寸出几档
const shots = import.meta.glob<{ default: ImageMetadata }>('./assets/works/*.jpg', { eager: true });
export const shot = (w: Work) => shots[`./assets/works/${w.domain.replace(/^www\./, '').split('.')[0]}.jpg`]!.default;
export const url = (w: Work) => `https://${w.domain}`;
