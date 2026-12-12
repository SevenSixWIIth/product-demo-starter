# Changelog

记录对使用者有影响的工程变化；版本遵循语义化版本，发布前人工审阅。

## [Unreleased]

### Added

- 为派生 Demo 收录 2,658 个 IconPark 线性图标、中文检索目录、操作映射及授权文件。
- 设计规范与资产搜集目录及交接指南，包含图标库专项、证据模板、验收清单和任务指令。
- Demo 组装交接指南，定义首轮验收、组装规则记录和试跑标准。
- PC 与 App 设计规范草案和共享 Lucide 候选图标库，按规则编号和平台管理验收。
- AI 工作台 V2 离线示例及桌面、移动 Web 任务旅程验收卡。
- AI 原生产品设计 Skill，包含规则选用、代码入口、验收剧本与规范维护方法。
- Phase 02 设计变量、设计基础预览和 15 个常用 Lucide 图标的选用规则。

### Changed

- Button、Input 和 Label 使用共享视觉变量。首页展示设计基础，工程验证页可通过 `/engineering-check` 访问。

## [0.1.0] - 2026-11-30

### Added

- React / TypeScript / Vite 单应用母工程与 pnpm 精确版本约束。
- Tailwind CSS、最小 shadcn/Radix 风格组件及 Lucide 图标集成。
- 最小工程验证页、语义变量入口和后续阶段目录。
- TypeScript 严格检查、ESLint 10 分层限制、Prettier 和仓库约束脚本。
- pnpm 锁文件及冻结安装验证；根据已发布 peerDependencies 使用兼容的 ESLint 10 插件组合。
- 项目规范、工程说明、阶段路线及 GitHub Actions 检查工作流。

此记录表示源码交付，不代表已发布 Git tag 或远端 CI 已通过。
