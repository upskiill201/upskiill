// Regenerates the "Money and personal finance" block in public/llms.txt:
// the /learn-money hub, one line per topic page, and every money post grouped
// by topic (topic guides from lib/seo/learnMoney.ts + scripts/seo/data/money-posts.json).
//   node scripts/seo/build-llms-money.mjs
// Fails if a listed post is missing or is a draft, so llms.txt never links a 404.
import fs from 'node:fs';
import yaml from 'js-yaml';

const SITE = 'https://www.teyro.app';
const reg = fs.readFileSync('lib/seo/learnMoney.ts', 'utf8').replace(/\r\n/g, '\n');
const extra = JSON.parse(fs.readFileSync('scripts/seo/data/money-posts.json', 'utf8'));

// Read each topic's slug, label, description and guides from the registry source.
const topics = [];
for (const chunk of reg.split(/\n  \{\n/).slice(1)) {
  const slug = chunk.match(/slug: '([^']+)'/)?.[1];
  const label = chunk.match(/label: '([^']+)'/)?.[1];
  const desc = chunk.match(/description:\s*\n?\s*'([^']+)'/)?.[1];
  const status = chunk.match(/status: '([^']+)'/)?.[1];
  const guides = [...(chunk.match(/guides: \[([\s\S]*?)\]/)?.[1] ?? '').matchAll(/'([^']+)'/g)].map((m) => m[1]);
  if (slug && label && desc) topics.push({ slug, label, desc: desc.replace(/\\'/g, "'"), status, guides });
}
if (topics.length < 9) throw new Error(`expected 9 money topics, parsed ${topics.length}`);

const title = (slug) => {
  const file = `content/blog/${slug}.mdx`;
  if (!fs.existsSync(file)) throw new Error(`missing post: ${slug}`);
  const fm = yaml.load(fs.readFileSync(file, 'utf8').split(/^---$/m)[1]);
  if (fm.draft) throw new Error(`draft post listed: ${slug}`);
  return fm.title;
};

const seen = new Set();
const out = ['<!-- money:start -->', '## Money and personal finance', '',
  'Teyro teaches personal finance in short, playable lessons: budgeting, saving, smarter spending, investing, building wealth and spotting scams. Guides below give a direct answer first, then examples, a step-by-step plan and an FAQ. General education, not financial advice.', '',
  `- [Learn personal finance](${SITE}/learn-money): every money topic on Teyro, with the course to start each one.`];
for (const t of topics) out.push(`- [${t.label}](${SITE}/learn-money/${t.slug}): ${t.desc}`);
out.push('');
for (const t of topics) {
  const slugs = [...new Set([...t.guides, ...(extra[t.slug] ?? [])])].filter((s) => !seen.has(s));
  if (!slugs.length) continue;
  slugs.forEach((s) => seen.add(s));
  const posts = slugs.map((s) => ({ s, title: title(s) })).sort((a, b) => a.title.localeCompare(b.title));
  out.push(`### ${t.label} ([topic page](${SITE}/learn-money/${t.slug}))`, '', ...posts.map((p) => `- [${p.title}](${SITE}/blog/${p.s})`), '');
}
out.push('<!-- money:end -->');

const START = '<!-- money:start -->', END = '<!-- money:end -->';
let s = fs.readFileSync('public/llms.txt', 'utf8');
const block = out.join('\n');
if (s.includes(START)) s = s.replace(new RegExp(`${START}[\\s\\S]*?${END}`), () => block);
else s = s.replace('<!-- guides:start -->', () => `${block}\n\n<!-- guides:start -->`);
fs.writeFileSync('public/llms.txt', s);
console.log(topics.length, 'money topics,', seen.size, 'money posts in llms.txt');
