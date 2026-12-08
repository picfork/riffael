// /llms.txt：给 AI 搜索看的站点摘要（llmstxt.org 格式），和首页一样从 data.ts 生成，作品增减会自动跟上
import type { APIRoute } from 'astro';
import { profile, contact, socials, works, groups, url } from '../data';
import { t, home } from '../i18n';

export const GET: APIRoute = ({ site }) => {
  const abs = (path: string) => new URL(path, site).href;
  const lines = [
    `# ${profile.name}`,
    '',
    `> ${t.en.description}`,
    '',
    `- [English homepage](${abs(home.en)})`,
    `- [中文首页](${abs(home.zh)})`,
    '',
    '## Work',
    ...groups.flatMap((g) => [
      '',
      `### ${g.title.en}`,
      '',
      ...works.filter((w) => w.group === g.id).map((w) => `- [${w.name}](${url(w)}): ${w.line.en} (live since ${w.since})`),
    ]),
    '',
    '## Contact',
    '',
    `- Email: ${contact.email}`,
    `- WeChat: ${contact.wechat}`,
    ...socials.map((s) => `- ${s.name.en} ${s.handle}: ${s.href}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
