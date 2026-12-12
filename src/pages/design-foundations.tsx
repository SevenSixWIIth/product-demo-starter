import { useState, type ReactNode } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Info,
  Menu,
  Pencil,
  Plus,
  Search,
  Settings,
  Trash2,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const sections = [
  { id: 'color', label: '色彩' },
  { id: 'type', label: '排版' },
  { id: 'spacing', label: '间距与圆角' },
  { id: 'components', label: '基础组件' },
  { id: 'icons', label: '图标' },
] as const;

const swatches = [
  {
    token: 'primary',
    label: '主操作',
    className: 'bg-primary text-primary-foreground',
  },
  {
    token: 'foreground',
    label: '主要文字',
    className: 'bg-foreground text-background',
  },
  {
    token: 'surface',
    label: '浅色表面',
    className: 'bg-surface text-foreground',
  },
  {
    token: 'background',
    label: '页面底色',
    className: 'bg-background text-foreground',
  },
  {
    token: 'muted',
    label: '弱化背景',
    className: 'bg-muted text-muted-foreground',
  },
  {
    token: 'accent',
    label: '轻量强调',
    className: 'bg-accent text-accent-foreground',
  },
  {
    token: 'destructive',
    label: '错误提示',
    className: 'bg-destructive text-background',
  },
];

const typeSamples = [
  {
    utility: 'text-ui-display',
    label: '展示标题',
    sample: '思路清晰，层次分明',
    className: 'text-ui-display font-semibold tracking-tight',
  },
  {
    utility: 'text-ui-heading',
    label: '章节标题',
    sample: 'Design foundations',
    className: 'text-ui-heading font-semibold',
  },
  {
    utility: 'text-ui-body',
    label: '正文',
    sample:
      '用清晰的层级组织信息。Clear hierarchy makes a demo easier to scan.',
    className: 'text-ui-body',
  },
  {
    utility: 'text-ui-label',
    label: '控件标签',
    sample: '名称 Name',
    className: 'text-ui-label font-medium',
  },
  {
    utility: 'text-ui-caption',
    label: '辅助文字',
    sample: '选填 Optional',
    className: 'text-ui-caption text-muted-foreground',
  },
];

const spacing = [
  { value: 4, className: 'w-ui-1' },
  { value: 8, className: 'w-ui-2' },
  { value: 12, className: 'w-ui-3' },
  { value: 16, className: 'w-ui-4' },
  { value: 24, className: 'w-ui-6' },
  { value: 32, className: 'w-ui-8' },
  { value: 48, className: 'w-ui-12' },
  { value: 64, className: 'w-ui-16' },
];

const iconGroups = [
  {
    label: '导航',
    items: [
      { Icon: ArrowLeft, name: 'ArrowLeft', use: '返回' },
      { Icon: ChevronDown, name: 'ChevronDown', use: '展开' },
      { Icon: ExternalLink, name: 'ExternalLink', use: '外部链接' },
      { Icon: Menu, name: 'Menu', use: '菜单' },
    ],
  },
  {
    label: '操作',
    items: [
      { Icon: Plus, name: 'Plus', use: '新增' },
      { Icon: Search, name: 'Search', use: '搜索' },
      { Icon: Pencil, name: 'Pencil', use: '编辑' },
      { Icon: Copy, name: 'Copy', use: '复制' },
      { Icon: Settings, name: 'Settings', use: '设置' },
      { Icon: Trash2, name: 'Trash2', use: '删除' },
      { Icon: X, name: 'X', use: '关闭' },
    ],
  },
  {
    label: '状态',
    items: [
      { Icon: Check, name: 'Check', use: '成功' },
      { Icon: Info, name: 'Info', use: '说明' },
      { Icon: AlertTriangle, name: 'AlertTriangle', use: '警告' },
      { Icon: AlertCircle, name: 'AlertCircle', use: '错误' },
    ],
  },
];

type SectionInfo = (typeof sections)[number];

function SpecimenSection({
  section,
  children,
}: {
  section: SectionInfo;
  children: ReactNode;
}) {
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className="scroll-mt-ui-8 border-t border-border pt-ui-6"
    >
      <h2
        id={`${section.id}-title`}
        className="mb-ui-4 text-ui-heading font-semibold tracking-tight"
      >
        {section.label}
      </h2>
      {children}
    </section>
  );
}

function ComponentSamples() {
  const [feedback, setFeedback] = useState('');

  return (
    <div className="grid overflow-hidden rounded-ui-panel border border-border md:grid-cols-2">
      <div className="border-b border-border bg-surface p-ui-6 md:border-r md:border-b-0">
        <h3 className="mb-ui-4 font-mono text-ui-label font-medium">Button</h3>
        <div className="flex flex-wrap gap-ui-3">
          <Button onClick={() => setFeedback('已触发主要按钮。')}>
            <Plus aria-hidden="true" />
            主要操作
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="self-center"
            onClick={() => setFeedback('已触发次要按钮。')}
          >
            次要操作
          </Button>
          <Button disabled>禁用</Button>
        </div>
        <p
          role="status"
          className="mt-ui-4 min-h-ui-6 text-ui-label text-muted-foreground"
        >
          {feedback}
        </p>
      </div>
      <div className="flex flex-col gap-ui-4 bg-background p-ui-6">
        <h3 className="font-mono text-ui-label font-medium">
          Input &amp; Label
        </h3>
        <div className="grid gap-ui-2">
          <Label htmlFor="sample-name">名称</Label>
          <Input id="sample-name" placeholder="输入名称" />
        </div>
        <div className="grid gap-ui-2">
          <Label htmlFor="invalid-name">项目简称</Label>
          <Input
            id="invalid-name"
            defaultValue="A"
            aria-invalid="true"
            aria-describedby="sample-error"
          />
          <p id="sample-error" className="text-ui-label text-destructive">
            请输入至少 2 个字符。
          </p>
        </div>
        <div className="grid gap-ui-2">
          <Label htmlFor="disabled-name">名称（禁用）</Label>
          <Input id="disabled-name" disabled defaultValue="示例文字" />
        </div>
      </div>
    </div>
  );
}

export function DesignFoundations() {
  return (
    <div className="min-h-svh bg-surface">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-ui-2 focus:left-ui-2 focus:z-10 focus:bg-background focus:p-ui-3"
      >
        跳到正文
      </a>
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-ui-4 gap-y-ui-2 px-ui-4 py-ui-4 sm:px-ui-8">
          <a
            href="/"
            aria-label="product-demo-starter 首页"
            className="font-mono text-ui-label font-semibold"
          >
            product-demo-starter
          </a>
          <a
            href="/engineering-check"
            className="inline-flex items-center gap-ui-2 text-ui-label text-muted-foreground underline-offset-4 hover:underline"
          >
            工程验证{' '}
            <ArrowUpRight className="size-ui-icon" aria-hidden="true" />
          </a>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-y-ui-8 px-ui-4 pt-ui-8 pb-ui-16 sm:px-ui-8 lg:grid-cols-[10rem_minmax(0,1fr)] lg:gap-x-ui-8 lg:pt-ui-12">
        <nav
          aria-label="设计基础目录"
          className="lg:sticky lg:top-ui-8 lg:self-start"
        >
          <p className="mb-ui-3 text-ui-caption font-medium text-muted-foreground">
            目录
          </p>
          <ul className="flex flex-wrap gap-ui-2 lg:flex-col lg:gap-ui-1">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="flex items-center justify-between gap-ui-2 rounded-ui-control px-ui-2 py-ui-2 text-ui-label hover:bg-muted lg:px-ui-3"
                >
                  {label}
                  <ArrowDown
                    className="hidden size-ui-icon text-muted-foreground lg:block"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <main id="main-content" tabIndex={-1} className="min-w-0 space-y-ui-12">
          <header>
            <h1 className="text-ui-display font-semibold tracking-tight">
              设计基础
            </h1>
            <p className="mt-ui-3 max-w-xl text-ui-body text-muted-foreground">
              用同一套色彩、排版、间距与图标规则搭建产品 Demo。
            </p>
          </header>

          <SpecimenSection section={sections[0]}>
            <ul className="grid grid-cols-2 overflow-hidden rounded-ui-panel border border-border sm:grid-cols-5">
              {swatches.map(({ token, label, className }, index) => (
                <li
                  key={token}
                  className={`flex min-h-28 flex-col justify-between gap-ui-4 p-ui-4 ${className} ${index === 0 ? 'col-span-2 sm:row-span-2' : ''}`}
                >
                  <code className="font-mono text-ui-caption wrap-anywhere">
                    --{token}
                  </code>
                  <span className="text-ui-label font-medium">{label}</span>
                </li>
              ))}
            </ul>
          </SpecimenSection>

          <SpecimenSection section={sections[1]}>
            <dl className="divide-y divide-border rounded-ui-panel border border-border bg-background">
              {typeSamples.map(({ utility, label, sample, className }) => (
                <div
                  key={utility}
                  className="grid gap-ui-2 px-ui-4 py-ui-4 sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-baseline sm:px-ui-6"
                >
                  <dt className="text-ui-label text-muted-foreground">
                    {label}
                    <code className="block font-mono text-ui-caption">
                      {utility}
                    </code>
                  </dt>
                  <dd className={className}>{sample}</dd>
                </div>
              ))}
            </dl>
          </SpecimenSection>

          <SpecimenSection section={sections[2]}>
            <div className="grid gap-ui-6 rounded-ui-panel border border-border bg-background p-ui-6 md:grid-cols-[minmax(0,1fr)_auto]">
              <ul className="grid max-w-md grid-cols-2 gap-x-ui-3 gap-y-ui-4 sm:grid-cols-4">
                {spacing.map(({ value, className }) => (
                  <li key={value} className="min-w-0">
                    <span
                      className={`block h-ui-3 max-w-full bg-primary ${className}`}
                      aria-hidden="true"
                    />
                    <span className="mt-ui-2 block font-mono text-ui-caption text-muted-foreground">
                      {value} px
                    </span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-start gap-ui-3 text-ui-caption text-muted-foreground">
                <span className="rounded-ui-control border border-input px-ui-3 py-ui-2">
                  控件圆角
                </span>
                <span className="rounded-ui-panel border border-input px-ui-3 py-ui-2">
                  面板圆角
                </span>
              </div>
            </div>
          </SpecimenSection>

          <SpecimenSection section={sections[3]}>
            <p className="mb-ui-4 text-ui-label text-muted-foreground">
              悬停或按 Tab 比较状态。点击按钮查看反馈。
            </p>
            <ComponentSamples />
          </SpecimenSection>

          <SpecimenSection section={sections[4]}>
            <p className="mb-ui-4 text-ui-label text-muted-foreground">
              Lucide 图标使用 2 px 线宽，按钮内 16 px，独立展示 24 px。
            </p>
            <div className="space-y-ui-6">
              {iconGroups.map(({ label, items }) => (
                <div key={label}>
                  <h3 className="mb-ui-2 text-ui-label font-medium">{label}</h3>
                  <ul className="grid grid-cols-2 overflow-hidden rounded-ui-panel border border-border bg-border gap-px sm:grid-cols-3 xl:grid-cols-4">
                    {items.map(({ Icon, name, use }) => (
                      <li
                        key={name}
                        className="flex min-w-0 items-center gap-ui-3 bg-background px-ui-3 py-ui-3"
                      >
                        <Icon
                          className="size-ui-icon-lg shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <span className="block text-ui-label">{use}</span>
                          <code className="block font-mono text-ui-caption wrap-anywhere text-muted-foreground">
                            {name}
                          </code>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </SpecimenSection>
        </main>
      </div>
    </div>
  );
}
