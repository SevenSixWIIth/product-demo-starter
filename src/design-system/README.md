# 设计基础

打开项目首页，查看色彩、排版、间距、基础组件和常用图标。当前采用浅色主题、中性底色和青绿主操作色，使用系统字体并提供中文字体回退。

## 在 Demo 中使用

1. 保留 `src/main.tsx` 里的全局样式导入。
2. 用 `bg-background text-foreground` 作为页面底色与正文，用 `bg-surface` 区分相邻区域。
3. 标题、说明文字和控件采用下表中的排版类。用 `gap-ui-4` 等间距类组织内容。
4. 优先复用 Button、Input 和 Label。控件状态由组件样式和原生属性共同表达。

| 规则       | 使用方式                                                                                                           |
| ---------- | ------------------------------------------------------------------------------------------------------------------ |
| 色彩       | `bg-primary text-primary-foreground` 用于主操作。辅助正文用 `text-muted-foreground`，错误提示用 `text-destructive` |
| 排版       | `text-ui-display` 用于页面主标题，`text-ui-heading` 用于章节标题，`text-ui-body` 用于正文                          |
| 标签和注释 | 使用 `text-ui-label` 和 `text-ui-caption`。导入名等代码标识可使用 `font-mono`                                      |
| 间距       | `ui-1/2/3/4/6/8/12/16` 对应 4、8、12、16、24、32、48、64 px，按默认根字号换算                                      |
| 圆角       | 控件使用 `rounded-ui-control`，面板使用 `rounded-ui-panel`                                                         |
| 焦点       | 使用 `outline-ring`，让键盘焦点边界清晰可见                                                                        |
| 输入错误   | 在 Input 设置 `aria-invalid="true"`，通过 `aria-describedby` 关联说明如何修正的文字                                |

## 选用图标

母工程预览页列出 15 个 Lucide 图标及其导入名。使用 Lucide 时优先复用清单内含义一致的图标。派生 Demo 可选用 [IconPark](../../design/icons/usage.md)，全界面沿用所选图标库的操作映射和尺寸。

- 按钮内图标为 16 px，独立展示可用 24 px。对应 `size-ui-icon` 和 `size-ui-icon-lg`，沿用 Lucide 的 2 px 线宽。
- 有文字的按钮或提示用 `aria-hidden="true"` 隐藏装饰图标。纯图标按钮用 `aria-label` 提供操作名称，例如“关闭”。
- 错误、警告和成功反馈配合文字。若现有图标无法准确表达含义，先确认新图标的用途，再补入预览清单。

## 修改规则

调色和尺寸数值统一在 `tokens/foundation.css` 调整。CSS 变量通过 `styles/globals.css` 的 `@theme inline` 暴露为 Tailwind 工具类。页面与组件引用语义角色，例如 `bg-primary`，具体色值由 tokens 决定。

新增变量时，先确认现有角色是否匹配。变更语义色时检查受影响的文字、边框和交互状态，使用预览页核对窄屏和键盘焦点。表单校验流程、加载与空状态属于后续交互模式库。
