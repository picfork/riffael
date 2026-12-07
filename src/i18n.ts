// 界面上的固定文案，中英各一份。内容（作品、简介、社交账号）在 data.ts。
import { profile, span, works, type Lang } from './data';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const n = works.length;
const { y0, m0, y1, m1, months } = span;

// 首页路径：中文在根，英文在 /en/
export const home: Record<Lang, string> = { zh: '/', en: '/en/' };

export const t = {
  zh: {
    htmlLang: 'zh-CN',
    ogLocale: 'zh_CN',
    title: `${profile.name} · ${profile.role.zh}，${months} 个月上线 ${n} 个产品`,
    description: `${profile.name}，一人公司，Build in Public。${y0} 年 ${m0} 月到 ${y0 === y1 ? '' : `${y1} 年 `}${m1} 月一个人上线了 ${n} 个产品：AI 图像工具、开发者 API、建站平台、跨境电商工具。作品、联系方式和社交账号都在这里。`,
    jobTitle: '独立开发者',
    skip: '跳到正文',
    nav: { label: '主导航', work: '作品', about: '关于', contact: '联系' },
    switchTo: { lang: 'en' as Lang, label: 'EN', aria: 'English version' },
    lead: `我是 ${profile.name}，一人公司，Build in Public。${y0} 年 ${m0} 月到 ${y0 === y1 ? '' : `${y1} 年 `}${m1} 月，我一个人上线了 ${n} 个产品，每一个现在都能打开、能用。`,
    // 关于我。数字和月份跟着 data.ts 的作品列表走
    bio: [
      `我是 ${profile.name}，一个人经营一家公司，Build in Public。`,
      `${y0} 年 ${m0} 月到 ${y0 === y1 ? '' : `${y1} 年 `}${m1} 月，我一个人上线了 ${n} 个产品：从想法、设计、写代码，到部署、SEO、接支付，全部自己来。做了什么、赚了多少、踩了哪些坑，都公开在抖音和 X 上。`,
      '我相信小而具体的产品：一个页面讲清楚它能做什么，先免费看效果，再决定要不要付钱。',
    ],
    seeWork: '看作品',
    wechat: '加微信',
    lineLabel: '部分作品的首页截图',
    since: (d: string) => `上线于 ${d}`,
    shotAlt: (name: string) => `${name} 首页截图`,
    statsLabel: '几个数字',
    stats: ['上线产品', '用了几个月', 'AI 图像工具', '团队人数'],
    workLead: '全部作品。点进去都是正在运行的产品，不是演示稿。',
    skillsLead: '每一条都能在上面的作品里找到证据。',
    skills: [
      ['从想法到上线', '设计、前后端、部署、支付、SEO，一个人走完全程。平均一周左右上线一个新产品。'],
      ['AI 图像产品', '把模型能力做成普通人一看就懂的功能：一张照片进去，出来贴纸、请柬、商品图。先免费看效果，再付费。'],
      ['Cloudflare 全栈', 'Workers、D1、R2、KV 上跑产品和 API，成本低、全球访问快，一个人也运维得过来。'],
      ['出海与搜索', '英文产品面向全球用户；结构化数据、llms.txt、多语言，让 Google 和 AI 搜索都找得到。'],
    ],
    contactLead: '合作、咨询，或者只是想聊聊产品，都欢迎。',
    seeQr: '看二维码',
    wechatId: '微信号：',
    wechatNote: '手机上可以长按二维码识别。加的时候说一声从 riffael.com 来的。',
    wechatAlt: (id: string) => `微信 ${id} 的二维码`,
    qrAlt: (app: string, id: string) => `${app}号 ${id} 的二维码`,
    qrNote: (app: string) => `手机上长按识别，或者打开${app}，在搜索页扫一扫。`,
    openProfile: '打开主页',
    close: '关闭',
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    title: `${profile.name} · ${profile.role.en}: ${n} products in ${months} months`,
    description: `${profile.name} runs a one-person company and builds in public: ${n} products shipped alone between ${MONTHS[m0 - 1]}${y0 === y1 ? '' : ` ${y0}`} and ${MONTHS[m1 - 1]} ${y1}, from AI image tools to a developer API, a website builder and a cross-border e-commerce tool. Work, contact and social links.`,
    jobTitle: 'Indie developer',
    skip: 'Skip to content',
    nav: { label: 'Main', work: 'Work', about: 'About', contact: 'Contact' },
    switchTo: { lang: 'zh' as Lang, label: '中文', aria: '中文版' },
    lead: `I’m ${profile.name}: a one-person company, building in public. Between ${MONTHS[m0 - 1]}${y0 === y1 ? '' : ` ${y0}`} and ${MONTHS[m1 - 1]} ${y1} I shipped ${n} products on my own, and every one of them is live and usable today.`,
    bio: [
      `I’m ${profile.name}: a one-person company, building in public.`,
      `Between ${MONTHS[m0 - 1]}${y0 === y1 ? '' : ` ${y0}`} and ${MONTHS[m1 - 1]} ${y1} I shipped ${n} products on my own, from idea, design and code to deployment, SEO and payments. What I build, what it earns and what goes wrong is all out in the open on Douyin and X.`,
      'I believe in small, specific products: one page that says clearly what it does, a free preview first, and payment only once you have seen the result.',
    ],
    seeWork: 'See the work',
    wechat: 'WeChat',
    lineLabel: 'Homepage screenshots of selected work',
    since: (d: string) => `Live since ${d}`,
    shotAlt: (name: string) => `${name} homepage`,
    statsLabel: 'In numbers',
    stats: ['Live products', 'Months', 'AI image tools', 'Team size'],
    workLead: 'Everything I have shipped. Each link opens a live product, not a mockup.',
    skillsLead: 'Each of these is backed by the work above.',
    skills: [
      ['Idea to launch', 'Design, front end, back end, deployment, payments and SEO, end to end by one person. Roughly one new product a week.'],
      ['AI image products', 'Model capabilities turned into features anyone gets at a glance: a photo goes in, stickers, invitations or product shots come out. Preview free, pay later.'],
      ['Full stack on Cloudflare', 'Products and APIs on Workers, D1, R2 and KV: cheap to run, fast worldwide, and simple enough for one person to operate.'],
      ['Global reach and search', 'English-first products for a worldwide audience, with structured data, llms.txt and several languages so Google and AI search can find them.'],
    ],
    contactLead: 'Collaboration, consulting, or just a chat about products: all welcome.',
    seeQr: 'QR code',
    wechatId: 'WeChat ID: ',
    wechatNote: 'On a phone, long-press the QR code to scan it. Mention you found me on riffael.com.',
    wechatAlt: (id: string) => `QR code for WeChat ID ${id}`,
    qrAlt: (app: string, id: string) => `QR code for ${app} account ${id}`,
    qrNote: (app: string) => `On a phone, long-press to scan, or open ${app} and use the scanner on its search page.`,
    openProfile: 'Open profile',
    close: 'Close',
  },
};
