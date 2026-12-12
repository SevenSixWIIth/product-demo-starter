# product-demo-starter 工程规范

## 定位与阶段

这是面向个人 AI 产品经理的通用 Demo 母工程。当前为 Phase 02：个人设计系统。
禁止添加具体业务功能、完整组件库、交互模式库、模型选择与调度机制。

## 目录与依赖

- app 装配 pages；pages 组合 components；components/ui 保存 shadcn 风格源码。
- components/shared 放业务无关组合组件；不能依赖 app、pages、templates、patterns。
- design-system 不依赖页面、组件或业务代码；tokens 是共享视觉变量的唯一来源。设计规则见 `src/design-system/README.md`。
- lib 只放实际使用的通用工具，不依赖上层页面。
- patterns、templates、.agents/skills、tests 仅预留，后续阶段按需建设。
- 使用 @/ 引用 src；不要通过相对路径绕过分层规则。

## 修改规则

先阅读 README、现有代码和配置，复用已有组件。已有页面和工程验证使用 lucide-react。派生 Demo 可以选用 IconPark，选用时先读 [IconPark 使用规范](design/icons/usage.md)，沿用同一套图标映射，并从目录确认新增图标的导出名。
依赖必须有本阶段用途，使用精确正式版本并更新锁文件；禁止顺带升级无关依赖。
不关闭检查规则、不扩大忽略目录，不使用无解释的类型抑制绕过错误。
共享色彩、字号、间距和圆角使用设计变量。新增 Lucide 图标可查预览页的常用清单。各 Demo 沿用所选图标库的尺寸与无障碍规则。
添加依赖、修改命令、目录或工程约定时，同步更新相关文档和 CHANGELOG。
本阶段没有测试框架，不创建伪测试命令，不把静态检查描述为浏览器回归测试。

## 验证与交付

使用 .nvmrc 指定 Node 及 packageManager 指定 pnpm。
修改后运行 pnpm check 和 pnpm build；涉及界面时检查 pnpm dev / pnpm preview。
交付说明必须列出实际通过的检查和未完成验证，不宣称未执行的 CI 已通过。
新增业务无关性和阶段范围由人工评审，Lint 无法完整判断语义。
