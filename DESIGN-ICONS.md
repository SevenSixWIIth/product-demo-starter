# PC 与 App 图标候选库

适用于 AI 工作台的桌面 Web 与移动 App。表内名称是 `lucide-react@0.468.0` 的候选 React 导出。两端共用同一语义和记录 ID；原生端须另核验实现入口。候选意图用于搜集和评审，同一场景正式采纳一个首选，其他条目可在不同场景使用或标作替代。已有采纳范围见 [分轮评审记录](DEMO-ASSEMBLY-HANDOFF.md#分轮评审记录)。

- 记录 ID 直接采用 `ICON-<导出名>`。版本以 [锁定发布](https://github.com/lucide-icons/lucide/releases/tag/0.468.0) 为准，包级权利证据见 [该版本 LICENSE](https://github.com/lucide-icons/lucide/blob/0.468.0/LICENSE)。逐图归属、原生素材接入和发布权利另评。
- 默认由可见文字传达动作，装饰图标从辅助技术隐藏。仅在工作台该控件的独立图标用法已获评审时，才使用具名的纯图标按钮。
- 桌面和 App 分别验收焦点、输入方式、热区和方向语义。App 的图标尺寸与可点击区域分开登记；原生回退为具名的文字控件。
- 所有条目默认是候选；原有 `Check` 和四个内部原型图标继续受先前评审范围约束。
- 320 按已核验的独立 React 组件计数。多个字形可以对应同一个待评审意图，首选图标仍须按场景确定。对话首批评审使用 `Send`、`Square`、`RotateCcw` 和 `LoaderCircle`，附件图标留到附件轮次。

## 对话与生成

| 导出名              | 候选意图     |
| ------------------- | ------------ |
| `Send`              | 发送消息     |
| `SendHorizontal`    | 横向发送候选 |
| `Square`            | 停止当前生成 |
| `RotateCcw`         | 重试该回合   |
| `RefreshCw`         | 主动刷新     |
| `MessageSquare`     | 会话入口     |
| `MessageCircle`     | 聊天消息     |
| `MessagesSquare`    | 会话列表     |
| `MessageSquarePlus` | 新建会话     |
| `MessageSquareText` | 文字对话     |
| `MessageSquareMore` | 对话更多操作 |
| `Bot`               | 助手身份     |
| `UserRound`         | 用户身份     |
| `WandSparkles`      | 辅助改写     |
| `Sparkles`          | AI 辅助功能  |
| `Brain`             | 推理能力说明 |
| `Lightbulb`         | 提示建议     |
| `Quote`             | 引用原文     |
| `TextCursorInput`   | 文本输入     |
| `LoaderCircle`      | 正在处理     |

## 工作台与导航

| 导出名            | 候选意图   |
| ----------------- | ---------- |
| `PanelLeft`       | 左侧栏     |
| `PanelRight`      | 右侧栏     |
| `PanelTop`        | 顶部区     |
| `PanelsTopLeft`   | 工作区布局 |
| `LayoutDashboard` | 工作台总览 |
| `LayoutGrid`      | 网格视图   |
| `LayoutList`      | 列表视图   |
| `Columns2`        | 双列       |
| `Columns3`        | 三列       |
| `Rows2`           | 双行       |
| `Rows3`           | 三行       |
| `PanelLeftOpen`   | 展开导航   |
| `PanelLeftClose`  | 收起导航   |
| `Menu`            | 导航菜单   |
| `House`           | 首页       |
| `Compass`         | 探索       |
| `History`         | 最近访问   |
| `Clock3`          | 时间顺序   |
| `Pin`             | 置顶       |
| `PinOff`          | 取消置顶   |

## 通用动作

| 导出名             | 候选意图       |
| ------------------ | -------------- |
| `Plus`             | 新建           |
| `Pencil`           | 编辑           |
| `Trash2`           | 删除           |
| `Search`           | 查找           |
| `CirclePlus`       | 新增条目候选   |
| `Minus`            | 减少           |
| `Copy`             | 复制           |
| `ClipboardPaste`   | 粘贴           |
| `Scissors`         | 剪切           |
| `Undo2`            | 撤销           |
| `Redo2`            | 重做           |
| `Save`             | 保存           |
| `Check`            | 确认或勾选候选 |
| `X`                | 关闭           |
| `CheckCheck`       | 批量标记已读   |
| `Ellipsis`         | 更多操作       |
| `EllipsisVertical` | 纵向更多       |
| `Filter`           | 筛选           |
| `ListFilter`       | 按条件筛选     |
| `Settings2`        | 调整选项       |

## 方向与滚动

| 导出名                | 候选意图     |
| --------------------- | ------------ |
| `ArrowLeft`           | 返回         |
| `ArrowRight`          | 前往         |
| `ArrowUp`             | 上移         |
| `ArrowDown`           | 下移         |
| `ChevronLeft`         | 上一项       |
| `ChevronRight`        | 下一项       |
| `ChevronUp`           | 收起候选     |
| `ChevronDown`         | 展开候选     |
| `ChevronsLeft`        | 跳到开头     |
| `ChevronsRight`       | 跳到结尾     |
| `ChevronsUp`          | 跳到顶部     |
| `ChevronsDown`        | 跳到底部     |
| `ArrowUpRight`        | 外部跳转提示 |
| `ExternalLink`        | 新窗口打开   |
| `CornerDownLeft`      | 回车键提示   |
| `MoveUpRight`         | 斜向移动     |
| `ArrowUpDown`         | 双向排序     |
| `ArrowDownWideNarrow` | 降序排序     |
| `ArrowUpNarrowWide`   | 升序排序     |
| `Move`                | 拖动         |

## 结果与反馈

| 导出名          | 候选意图     |
| --------------- | ------------ |
| `CircleCheck`   | 成功状态     |
| `CircleX`       | 失败状态     |
| `CircleAlert`   | 异常状态     |
| `TriangleAlert` | 警告         |
| `Info`          | 信息提示     |
| `CircleHelp`    | 帮助         |
| `Ban`           | 禁止或不可用 |
| `CirclePause`   | 暂停状态     |
| `CirclePlay`    | 开始播放     |
| `CircleStop`    | 已停止状态   |
| `OctagonAlert`  | 高优先级告警 |
| `Bell`          | 通知入口     |
| `BellOff`       | 静音通知     |
| `BellRing`      | 关注通知     |
| `BadgeCheck`    | 已验证       |
| `BadgeAlert`    | 待关注       |
| `ShieldCheck`   | 校验完成     |
| `ShieldAlert`   | 安全提示     |
| `BellDot`       | 有未读通知   |
| `Activity`      | 活动状态     |

## 任务与自动化

| 导出名                | 候选意图   |
| --------------------- | ---------- |
| `ListTodo`            | 任务清单   |
| `ListChecks`          | 检查清单   |
| `ListTree`            | 层级步骤   |
| `Workflow`            | 工作流     |
| `GitBranch`           | 流程分支   |
| `GitMerge`            | 合并流程   |
| `GitPullRequest`      | 变更审核   |
| `GitCommitHorizontal` | 提交记录   |
| `CircleDot`           | 当前步骤   |
| `CircleDashed`        | 未运行步骤 |
| `CircleEllipsis`      | 等待处理   |
| `Hourglass`           | 排队       |
| `Timer`               | 计时       |
| `ClockArrowUp`        | 后续执行   |
| `CalendarClock`       | 预约执行   |
| `CalendarDays`        | 日程       |
| `Zap`                 | 快速操作   |
| `Pause`               | 暂停执行   |
| `Play`                | 继续执行   |
| `Flag`                | 里程碑     |

## 文档与知识

| 导出名            | 候选意图     |
| ----------------- | ------------ |
| `File`            | 普通文件     |
| `FileText`        | 文本文档     |
| `FileCode`        | 源代码文件   |
| `FileJson`        | JSON 文件    |
| `FileSpreadsheet` | 电子表格     |
| `FileImage`       | 图像文件     |
| `FileVideo`       | 视频文件     |
| `FileAudio`       | 音频文件     |
| `FileArchive`     | 归档文件     |
| `FilePlus`        | 新建文件     |
| `FilePen`         | 编辑文件     |
| `FileSearch`      | 搜索文件     |
| `FileCheck`       | 审核文件     |
| `FileX`           | 文件异常候选 |
| `Folder`          | 文件夹       |
| `FolderOpen`      | 打开文件夹   |
| `FolderPlus`      | 新建文件夹   |
| `Library`         | 资料库       |
| `BookOpen`        | 查看资料     |
| `NotebookPen`     | 笔记         |

## 附件与交换

| 导出名            | 候选意图     |
| ----------------- | ------------ |
| `Paperclip`       | 添加附件     |
| `Upload`          | 上传         |
| `Download`        | 下载         |
| `CloudUpload`     | 上传到云端   |
| `CloudDownload`   | 从云端下载   |
| `Cloud`           | 云空间       |
| `CloudOff`        | 云端不可用   |
| `ImagePlus`       | 添加图片     |
| `FileUp`          | 上传文件     |
| `FileDown`        | 下载文件     |
| `FolderUp`        | 上传文件夹   |
| `FolderDown`      | 下载文件夹   |
| `Link`            | 关联资源     |
| `Link2`           | 链接         |
| `Unlink`          | 解除链接     |
| `Share`           | 分享系统入口 |
| `Share2`          | 分享给他人   |
| `Import`          | 导入         |
| `ArrowUpFromLine` | 导出         |
| `Archive`         | 归档         |

## 编辑与排版

| 导出名                | 候选意图     |
| --------------------- | ------------ |
| `Bold`                | 粗体         |
| `Italic`              | 斜体         |
| `Underline`           | 下划线       |
| `Strikethrough`       | 删除线       |
| `Heading1`            | 一级标题     |
| `Heading2`            | 二级标题     |
| `Heading3`            | 三级标题     |
| `List`                | 无序列表     |
| `ListOrdered`         | 编号列表     |
| `IndentIncrease`      | 增加缩进     |
| `IndentDecrease`      | 减少缩进     |
| `AlignLeft`           | 左对齐       |
| `AlignCenter`         | 居中对齐     |
| `AlignRight`          | 右对齐       |
| `AlignJustify`        | 两端对齐     |
| `Code`                | 内联代码     |
| `CodeXml`             | 标记代码     |
| `Braces`              | 代码结构     |
| `Highlighter`         | 高亮文本     |
| `SeparatorHorizontal` | 插入水平分隔 |

## 输出与预览

| 导出名              | 候选意图   |
| ------------------- | ---------- |
| `Eye`               | 预览       |
| `EyeOff`            | 隐藏内容   |
| `ScanEye`           | 检查预览   |
| `Expand`            | 放大视图   |
| `Shrink`            | 缩小视图   |
| `Maximize2`         | 最大化     |
| `Minimize2`         | 恢复尺寸   |
| `Fullscreen`        | 切换全屏   |
| `ZoomIn`            | 放大内容   |
| `ZoomOut`           | 缩小内容   |
| `Presentation`      | 演示       |
| `Printer`           | 打印       |
| `ClipboardCopy`     | 复制产物   |
| `FileOutput`        | 输出文件   |
| `Sheet`             | 工作表产物 |
| `Table2`            | 表格视图   |
| `FileChartColumn`   | 报告产物   |
| `GalleryHorizontal` | 横向画廊   |
| `NotebookTabs`      | 分册内容   |
| `AppWindow`         | 应用预览   |

## 数据与图表

| 导出名                | 候选意图 |
| --------------------- | -------- |
| `Database`            | 数据源   |
| `DatabaseBackup`      | 数据备份 |
| `ChartColumn`         | 柱形图   |
| `ChartBar`            | 条形图   |
| `ChartLine`           | 折线图   |
| `ChartArea`           | 面积图   |
| `ChartPie`            | 饼图     |
| `ChartScatter`        | 散点图   |
| `ChartNoAxesCombined` | 组合趋势 |
| `ChartCandlestick`    | 蜡烛图   |
| `ChartGantt`          | 甘特图   |
| `ChartNetwork`        | 网络图   |
| `ChartSpline`         | 平滑曲线 |
| `Radar`               | 雷达图   |
| `Network`             | 树状关系 |
| `TrendingUp`          | 上升趋势 |
| `TrendingDown`        | 下降趋势 |
| `Percent`             | 百分比   |
| `Sigma`               | 求和     |
| `Calculator`          | 计算     |

## 媒体与语音

| 导出名          | 候选意图     |
| --------------- | ------------ |
| `Mic`           | 开启语音输入 |
| `MicOff`        | 关闭麦克风   |
| `AudioLines`    | 音频波形     |
| `AudioWaveform` | 音频轮廓     |
| `Volume2`       | 声音开启     |
| `VolumeX`       | 声音静音     |
| `Headphones`    | 开始收听     |
| `Speaker`       | 扬声器       |
| `Radio`         | 直播音频     |
| `Music2`        | 音乐         |
| `Video`         | 视频         |
| `VideoOff`      | 关闭视频     |
| `Camera`        | 拍摄         |
| `CameraOff`     | 相机关闭     |
| `Image`         | 图片         |
| `Images`        | 多图         |
| `Captions`      | 字幕         |
| `SkipBack`      | 上一段       |
| `SkipForward`   | 下一段       |
| `MonitorPlay`   | 屏幕播放     |

## 协作与账户

| 导出名       | 候选意图   |
| ------------ | ---------- |
| `Users`      | 成员列表   |
| `UsersRound` | 团队候选   |
| `UserPlus`   | 邀请成员   |
| `UserMinus`  | 移除成员   |
| `UserCheck`  | 成员已确认 |
| `UserX`      | 成员不可用 |
| `Contact`    | 联系人     |
| `AtSign`     | 提及       |
| `Mail`       | 邮件       |
| `MailOpen`   | 邮件已打开 |
| `Inbox`      | 收件箱     |
| `SendToBack` | 移动到后层 |
| `LogIn`      | 登录       |
| `LogOut`     | 退出登录   |
| `CircleUser` | 个人资料   |
| `IdCard`     | 身份卡     |
| `Badge`      | 身份标记   |
| `Handshake`  | 协作       |
| `ThumbsUp`   | 正向反馈   |
| `ThumbsDown` | 负向反馈   |

## 安全与隐私

| 导出名            | 候选意图     |
| ----------------- | ------------ |
| `Lock`            | 锁定         |
| `LockOpen`        | 解锁         |
| `KeyRound`        | 密钥         |
| `Fingerprint`     | 生物识别     |
| `ScanFace`        | 面容识别     |
| `Shield`          | 安全设置     |
| `ShieldOff`       | 关闭防护状态 |
| `ShieldQuestion`  | 安全帮助     |
| `ShieldBan`       | 阻止访问     |
| `FileLock`        | 锁定文件     |
| `FolderLock`      | 锁定目录     |
| `UserRoundCog`    | 用户权限设置 |
| `UserRoundCheck`  | 验证用户     |
| `Cookie`          | Cookie 设置  |
| `EyeClosed`       | 内容隐藏候选 |
| `ScanLine`        | 扫描         |
| `QrCode`          | 二维码       |
| `BadgeInfo`       | 权限说明     |
| `CircleOff`       | 不可用       |
| `LockKeyholeOpen` | 解除锁定候选 |

## 设备与输入

| 导出名            | 候选意图   |
| ----------------- | ---------- |
| `Monitor`         | 桌面设备   |
| `Laptop`          | 笔记本电脑 |
| `Smartphone`      | 手机       |
| `Tablet`          | 平板       |
| `Keyboard`        | 键盘帮助   |
| `Mouse`           | 鼠标输入   |
| `MousePointer2`   | 指针       |
| `Touchpad`        | 触控板     |
| `Hand`            | 手势       |
| `Command`         | Command 键 |
| `Option`          | Option 键  |
| `Globe`           | 语言或全球 |
| `Languages`       | 翻译       |
| `Sun`             | 浅色主题   |
| `Moon`            | 深色主题   |
| `SunMoon`         | 跟随主题   |
| `Wifi`            | 在线连接   |
| `WifiOff`         | 离线       |
| `Bluetooth`       | 蓝牙       |
| `BatteryCharging` | 设备充电   |

## 管理与偏好

| 导出名              | 候选意图   |
| ------------------- | ---------- |
| `Settings`          | 设置       |
| `Cog`               | 系统选项   |
| `SlidersHorizontal` | 水平调节   |
| `SlidersVertical`   | 垂直调节   |
| `Palette`           | 色板       |
| `Paintbrush`        | 样式编辑   |
| `SwatchBook`        | 主题色集   |
| `Tag`               | 标签       |
| `Tags`              | 多个标签   |
| `Bookmark`          | 收藏       |
| `BookmarkCheck`     | 已收藏     |
| `Star`              | 加星       |
| `StarOff`           | 取消加星   |
| `Heart`             | 喜欢       |
| `HeartOff`          | 取消喜欢   |
| `Gift`              | 权益       |
| `Package`           | 资源包     |
| `Boxes`             | 多个资源包 |
| `Puzzle`            | 扩展模块   |
| `Plug`              | 连接       |
