/** Programs to start from on the code page. The website's, with a few of the app's own. */
import { CHALLENGES as SHARED, EXAMPLES, RN_EXAMPLES, TS_EXAMPLES, type PlaygroundExample } from '@/lib/code/playground';
import type { RunLanguage } from '@/lib/lesson/blocks';
import { color } from '~/theme/tokens';

export const LANGUAGES: RunLanguage[] = ['python', 'javascript', 'html', 'react-native', 'typescript', 'sql', 'c'];

const only = (from: PlaygroundExample[], ...ids: string[]) => from.filter((e) => ids.includes(e.id));

const SAVINGS = `# How long until you reach your goal?
goal = 1200
saved = 0
weeks = 0

while saved < goal:
    saved += 35
    weeks += 1

print(f"\${goal} takes {weeks} weeks at $35 a week.")
`;

const STYLED = `<style>
  body { font-family: sans-serif; background: ${color.ink}; color: white; padding: 24px; }
  h1 { color: ${color.gold}; }
</style>

<h1>Night Owl Coffee</h1>
<p>Open until 2 a.m., every day.</p>
`;

const CARD = `<style>
  .card { border: 3px solid ${color.brand}; border-radius: 20px; padding: 18px; }
  .card h2 { margin: 0 0 6px; }
  .price { color: ${color.correctDark}; font-weight: bold; }
</style>

<div class="card">
  <h2>Window seat</h2>
  <p>One coffee, one cake, one hour.</p>
  <p class="price">$9</p>
</div>
`;

export const STARTERS: Record<RunLanguage, PlaygroundExample[]> = {
  python: [...only(EXAMPLES, 'hello'), { id: 'goal', label: 'Savings goal', code: SAVINGS }, ...only(EXAMPLES, 'table', 'guess', 'name')],
  typescript: TS_EXAMPLES.map((e) => (e.id === 'ts-hello' ? { ...e, code: e.code.replace('Grace', 'Maya') } : e)),
  html: [
    { id: 'html-hello', label: 'Hello', code: `<h1>Hello, I'm Maya</h1>\n<p>Change my name to yours and watch the page change.</p>\n` },
    { id: 'html-styled', label: 'With style', code: STYLED },
    { id: 'html-card', label: 'A card', code: CARD },
  ],
  'react-native': RN_EXAMPLES,
  javascript: [
    { id: 'js-hello', label: 'Hello', code: `// Change the name and tap Run.\nconst name = "Maya";\nconsole.log(\`Hello, \${name}!\`);\n` },
    { id: 'js-list', label: 'A shopping list', code: `const basket = [\n  { item: "Bread", price: 3.5 },\n  { item: "Eggs", price: 4.2 },\n  { item: "Coffee", price: 8.9 },\n];\n\nlet total = 0;\nfor (const { item, price } of basket) {\n  console.log(\`\${item}: $\${price.toFixed(2)}\`);\n  total += price;\n}\nconsole.log(\`Total: $\${total.toFixed(2)}\`);\n` },
    { id: 'js-dice', label: 'Roll the dice', code: `let rolls = 0;\nlet dice = 0;\n\nwhile (dice !== 6) {\n  dice = Math.floor(Math.random() * 6) + 1;\n  rolls += 1;\n  console.log(\`Roll \${rolls}: \${dice}\`);\n}\nconsole.log(\`A six, after \${rolls} rolls!\`);\n` },
  ],
  sql: [
    { id: 'sql-first', label: 'Your first table', code: `CREATE TABLE books (title TEXT, pages INTEGER);\n\nINSERT INTO books VALUES\n  ('The Long Way Home', 312),\n  ('Small Hours', 148),\n  ('Saltwater', 260);\n\nSELECT title, pages FROM books ORDER BY pages;\n` },
    { id: 'sql-sum', label: 'Add it up', code: `CREATE TABLE sales (day TEXT, amount REAL);\n\nINSERT INTO sales VALUES\n  ('Monday', 120),\n  ('Monday', 45),\n  ('Tuesday', 210);\n\nSELECT day, SUM(amount) AS total\nFROM sales\nGROUP BY day;\n` },
  ],
  c: [
    { id: 'c-hello', label: 'Hello', code: `#include <stdio.h>\n\nint main(void) {\n    char name[] = "Maya";\n    printf("Hello, %s!\\n", name);\n    return 0;\n}\n` },
    { id: 'c-count', label: 'Countdown', code: `#include <stdio.h>\n\nint main(void) {\n    for (int i = 5; i > 0; i--) {\n        printf("%d\\n", i);\n    }\n    printf("Lift off!\\n");\n    return 0;\n}\n` },
  ],
};

export const CHALLENGES = SHARED;
