import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import * as lucide from 'lucide-react';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const require = createRequire(import.meta.url);
const { version } = require('lucide-react/package.json');
const license = readFileSync(
  new URL('../../node_modules/lucide-react/LICENSE', import.meta.url),
  'utf8',
);
const catalog = readFileSync(
  new URL('../../DESIGN-ICONS.md', import.meta.url),
  'utf8',
);
const categories = new Map();
const seen = new Set();
let icons;

for (const line of catalog.split('\n')) {
  if (line.startsWith('## ')) {
    icons = [];
    categories.set(line.slice(3), icons);
  }
  const match = /^\| `([A-Za-z0-9]+)`\s*\|\s*([^|]+)\|$/.exec(line);
  if (!match) continue;
  const [, name, purpose] = match;
  if (!icons || !lucide[name] || seen.has(name))
    throw new Error(`Invalid icon entry: ${name}`);
  seen.add(name);
  icons.push({ name, purpose: purpose.trim() });
}
if (!seen.size) throw new Error('Expected icon groups in DESIGN-ICONS.md');

const groups = Array.from(categories, ([title, entries]) =>
  createElement(
    'section',
    { key: title },
    createElement('h2', null, title),
    createElement(
      'ul',
      null,
      entries.map(({ name, purpose }) =>
        createElement(
          'li',
          { key: name },
          createElement(lucide[name], { size: 24, 'aria-hidden': true }),
          createElement('code', null, name),
          createElement('span', null, purpose),
        ),
      ),
    ),
  ),
);
const css = `
  body {
    max-width: 78rem;
    margin: auto;
    padding: 1rem;
    color: #171717;
    background: #fff;
    font: 1rem/1.5 system-ui, sans-serif;
  }
  ul {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
    gap: .5rem;
    list-style: none;
    padding: 0;
  }
  li {
    display: grid;
    gap: .25rem;
    border: 1px solid #d4d4d4;
    border-radius: .5rem;
    padding: .65rem;
    overflow-wrap: anywhere;
  }
  li span { font-size: .875rem; color: #525252; }
  pre { white-space: pre-wrap; }
`;
const page = createElement(
  'html',
  { lang: 'zh-CN' },
  createElement(
    'head',
    null,
    createElement('meta', { charSet: 'utf-8' }),
    createElement('meta', {
      name: 'viewport',
      content: 'width=device-width, initial-scale=1',
    }),
    createElement('title', null, 'AI 原生产品图标目录'),
    createElement('style', null, css),
  ),
  createElement(
    'body',
    null,
    createElement(
      'main',
      null,
      createElement('h1', null, 'AI 原生产品图标目录'),
      createElement(
        'p',
        null,
        `Lucide React ${version} · ${seen.size} 个候选。可用浏览器查找名称或用途。`,
      ),
      ...groups,
      createElement(
        'details',
        null,
        createElement('summary', null, 'Lucide 版权和许可'),
        createElement('pre', null, license),
      ),
    ),
  ),
);
process.stdout.write('<!doctype html>\n' + renderToStaticMarkup(page) + '\n');
