# product-demo-starter

面向个人 AI 产品经理的通用产品 Demo 母工程。当前建设 Phase 02 个人设计系统。

Phase 01 的验证记录见 [VALIDATION.md](VALIDATION.md)。Phase 02 的视觉规则见 [设计基础说明](src/design-system/README.md)。

## 环境与启动

使用 `.nvmrc` 中的 Node.js 24.22.3 和 `package.json` 中的 pnpm 12.3.4。
可使用自己的 Node 版本管理工具；Windows 如未安装 pnpm，可执行 `npm install --global pnpm@12.3.4`。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

依赖与工具版本已固定，提交的锁文件用于复现安装。升级依赖时单独评审并更新锁文件。

打开终端输出的本地地址即可查看设计基础预览，`/engineering-check` 保留工程验证入口。`pnpm preview` 用于本地验证构建产物，不是生产服务器。

| 命令                            | 用途                               |
| ------------------------------- | ---------------------------------- |
| pnpm dev                        | Vite 开发与热更新                  |
| pnpm typecheck                  | 检查应用及 Vite 配置               |
| pnpm lint / pnpm lint:fix       | 检查 / 显式修复代码规范            |
| pnpm format / pnpm format:check | 格式化 / 只读格式检查              |
| pnpm check:repository           | 校验工具版本、精确依赖与锁文件约定 |
| pnpm check                      | 仓库约定、类型、Lint、格式检查     |
| pnpm build                      | 类型检查和生产构建，输出 dist      |
| pnpm preview                    | 预览 dist                          |

## 目录

- `src/app`：根组件装配；`src/pages`：当前可运行页面。
- `src/components/ui`：Button、Input、Label，采用 shadcn/Radix 组件方式，源码由本工程维护。
- `src/components/shared`：未来通用组合组件。
- `src/design-system/styles`：Tailwind CSS v4 入口；`tokens`：色彩、排版、间距、圆角和图标尺寸。
- `src/lib`：必要通用工具；`src/assets`：构建处理的资源；`public`：原样复制资源。
- `src/patterns`：Phase 03 预留；`src/templates`：Phase 04 页面资产预留。
- `.agents/skills`：Phase 05 预留；`tests`：Phase 06 预留。
- `scripts`：小型仓库约束脚本；`.github/workflows`：CI。

## 技术与边界

React、TypeScript、Vite、Tailwind CSS、shadcn/ui 风格源码、Radix、Lucide React。
使用单应用单包 SPA、ES Modules 和 @/ 路径别名。依赖版本以 package.json 和 pnpm-lock.yaml 为准。
页面入口通过路径区分。设计基础预览采用浅色主题、系统字体及青绿强调色。

设计系统及后续阶段的资料搜集从 [资产目录](DESIGN-CATALOG.md) 选任务，按 [搜集与交接流程](DESIGN-RESEARCH.md) 提交。目录覆盖设计规范、图标库、素材、交互模式、组件库、页面模板和质量验收。

从首轮盘点到 AI 组装 Demo 的分批交接和试跑验收见 [Demo 组装交接](DEMO-ASSEMBLY-HANDOFF.md)。

[AI 工作台 V2 离线示例](docs/examples/ai-workbench-v2.html)展示桌面三栏、移动 Web 确认弹窗和任务结果。下载 HTML 后用浏览器打开即可运行。

让 AI 按规则组装或评审 AI 原生产品时，使用 [AI 原生产品设计 Skill](docs/skills/ai-native-design/SKILL.md)。[独立安装包](docs/skills/ai-native-design.zip)附带规范册、候选图标和离线示例。更新资料后运行 `python3 docs/skills/package-ai-native-design.py` 重新打包。

桌面 Web 和移动 App 的 [规范册及共用图标库](DESIGN-CATALOG.md#pc-与-app-规范册) 按平台组合，并区分草案、已采纳和已实测范围。

`components.json` 保存 shadcn 路径与基础配置。现有三个组件为手动集成的最小源码，未宣称由 CLI 生成。
后续需要使用 CLI 时，应先核实并固定已发布版本，审阅生成 diff 及新依赖；不要直接覆盖已维护组件。

新 Demo 可选用 [IconPark 图标库](design/icons/usage.md)。仓库附带 2,658 个线性 SVG 的数据、中文可检索目录和常用操作映射。

## 从母工程创建 Demo

建议在 GitHub 启用 Template Repository 后，使用模板创建独立仓库，也可复制工程并重新初始化 Git。
模板开关尚需仓库所有者设置。派生 Demo 独立维护业务逻辑；当前不提供上游更新自动同步。
不要把派生项目的业务代码回灌母工程。

## 验证

运行 `pnpm check`、`pnpm build`，再检查 `pnpm dev` 与 `pnpm preview`。
在设计基础预览检查页面导航、组件状态、图标与窄屏布局。工程验证页用于检查表单提交和键盘交互。
目标为当前稳定桌面 Chrome、Edge、Firefox、Safari；不承诺旧浏览器兼容。
没有安装测试框架，也没有自动化交互回归。GitHub Actions 仅检查安装、静态质量与构建。
工作流不等于分支保护；设置 required checks 需要仓库管理操作。

## 版本与授权

人工维护 CHANGELOG，工程升级单独评审。当前未选择许可证；公开仓库不自动授予开源许可。
`private: true` 仅防止 npm 误发布。路线见 ROADMAP，Agent 规则见 AGENTS。
