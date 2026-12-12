import { useState } from 'react';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function EngineeringCheck() {
  const [value, setValue] = useState('');
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('尚未执行交互验证。');
  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-svh max-w-2xl flex-col justify-center gap-ui-6 px-ui-6 py-ui-12"
    >
      <header className="space-y-ui-3">
        <a
          className="text-ui-label text-primary underline underline-offset-4"
          href="/"
        >
          返回设计基础
        </a>
        <p className="text-ui-label text-muted-foreground">
          Phase 01 · 工程基础设施
        </p>
        <h1 className="wrap-anywhere text-ui-heading font-semibold">
          product-demo-starter
        </h1>
        <p className="text-muted-foreground">
          用于验证组件、样式、图标和 React 交互链路。
        </p>
      </header>
      <form
        className="space-y-ui-4"
        onSubmit={(event) => {
          event.preventDefault();
          setCount(count + 1);
          setMessage(
            `第 ${count + 1} 次交互已响应。${value.trim() ? `输入内容：${value.trim()}` : '当前未输入内容。'}`,
          );
        }}
      >
        <div className="space-y-ui-2">
          <Label htmlFor="check-input">验证文本</Label>
          <Input
            id="check-input"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="输入任意文本"
          />
        </div>
        <Button type="submit">
          <Check aria-hidden="true" />
          验证交互
        </Button>
        <p
          role="status"
          className="min-h-ui-12 wrap-anywhere text-ui-label text-muted-foreground"
        >
          {message}
        </p>
      </form>
    </main>
  );
}
