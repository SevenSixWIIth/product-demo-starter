# IconPark 图标使用规范

仓库收录 2,658 个 IconPark 图标。新 Demo 可以选用 IconPark 作为整套界面的图标库。开发时先确定该 Demo 的图标库，同一界面的操作、导航和状态图标沿用同一套风格。

- [全量目录](catalog.json)可按中文名称 `title`、分类 `categoryCN` 或关键词 `tag` 查找。`name` 是 SVG 资产键，`reactExport` 是 React 实际导出名。
- [线性 SVG 数据](vendor/icon-park-outline.json)包含每个图标的 SVG 内部元素 `body`。无 React 的 Demo 可以选取所需条目，用集合的 `width`、`height` 作为默认 viewBox 尺寸，并尊重单个条目的尺寸覆盖。仅把用到的图标放入页面。
- React Demo 使用 `@icon-park/react@1.4.2` 的具名导入。常规界面使用 `outline`，按钮和工具栏用 16px，侧栏和主导航用 20px，颜色继承 `currentColor`。
- 有文字标签的控件将图标设为装饰。纯图标按钮需要具名，点击热区由按钮控制。状态图标搭配可见文本或可访问状态说明。

| 意图     | 资产键       | React 导出  |
| -------- | ------------ | ----------- |
| 首页     | `home`       | `Home`      |
| 搜索     | `search`     | `Search`    |
| 筛选     | `filter`     | `Filter`    |
| 新建     | `add`        | `Add`       |
| 编辑     | `edit`       | `Edit`      |
| 删除     | `delete`     | `Delete`    |
| 导出     | `export`     | `Export`    |
| 关闭     | `close`      | `Close`     |
| 刷新     | `refresh`    | `Refresh`   |
| 客户群   | `peoples`    | `Peoples`   |
| 趋势分析 | `chart-line` | `ChartLine` |
| 历史记录 | `history`    | `History`   |

```tsx
import { Search } from '@icon-park/react';

<button type="submit">
  <Search theme="outline" size={16} aria-hidden="true" />
  搜索
</button>;
```

## 来源与许可

- 目录来自 [ByteDance IconPark](https://github.com/bytedance/IconPark) 的 [React 1.4.2 发布包](https://www.npmjs.com/package/@icon-park/react/v/1.4.2)，补充了从发布包读取的 React 导出名。
- SVG 数据来自 [Iconify IconPark Outline](https://icon-sets.iconify.design/icon-park-outline/) 的 [1.2.4 数据包](https://www.npmjs.com/package/@iconify-json/icon-park-outline/v/1.2.4)，对应 IconPark 1.4.2。仓库副本仅调整 JSON 排版。
- 资产采用 [Apache-2.0](vendor/LICENSE)。分发时随附许可证并保留原有归属声明。
