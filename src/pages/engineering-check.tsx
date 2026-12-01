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
    <main className="mx-auto flex min-h-svh max-w-2xl flex-col justify-center gap-6 px-6 py-12">
      <header className="space-y-3">
        <p className="text-sm text-muted-foreground">Phase 01 · 工程基础设施</p>
        <h1 className="break-words text-2xl font-semibold">
          product-demo-starter
        </h1>
        <p className="text-muted-foreground">
          用于验证组件、样式、图标和 React 交互链路。此页面不代表正式设计风格。
        </p>
      </header>
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          setCount(count + 1);
          setMessage(
            `第 ${count + 1} 次交互已响应。${value.trim() ? `输入内容：${value.trim()}` : '当前未输入内容。'}`,
          );
        }}
      >
        <div className="space-y-2">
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
          className="min-h-12 break-words text-sm text-muted-foreground"
        >
          {message}
        </p>
      </form>
    </main>
  );
}
