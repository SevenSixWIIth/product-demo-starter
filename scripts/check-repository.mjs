import { existsSync, readFileSync } from 'node:fs';
const pkg = JSON.parse(
  readFileSync(new URL('../package.json', import.meta.url), 'utf8'),
);
const root = new URL('../', import.meta.url);
if (!existsSync(new URL('pnpm-lock.yaml', root)))
  throw new Error('缺少 pnpm-lock.yaml，请先完成依赖安装');
const invalid = [
  'package-lock.json',
  'yarn.lock',
  'bun.lock',
  'bun.lockb',
].filter((file) => existsSync(new URL(file, root)));
if (invalid.length)
  throw new Error(`仅允许 pnpm 锁文件：${invalid.join(', ')}`);
if (!process.versions.node.startsWith('24.'))
  throw new Error('需要 Node.js 24.x');
if (
  process.env.npm_config_user_agent?.split(' ')[0] !==
  pkg.packageManager.replace('@', '/')
)
  throw new Error(`请使用 ${pkg.packageManager}`);
for (const dependencies of [pkg.dependencies, pkg.devDependencies]) {
  for (const [name, version] of Object.entries(dependencies)) {
    if (!/^\d+\.\d+\.\d+$/.test(version))
      throw new Error(`依赖必须固定正式精确版本：${name}`);
  }
}
console.log('Repository conventions passed.');
