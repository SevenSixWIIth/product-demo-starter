import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
export function Input({
  className,
  type = 'text',
  ...props
}: ComponentProps<'input'>) {
  return (
    <input
      data-slot="input"
      type={type}
      className={cn(
        'h-ui-control w-full min-w-0 rounded-ui-control border border-input bg-background px-ui-3 text-ui-body text-foreground placeholder:text-muted-foreground enabled:hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:bg-muted disabled:opacity-60 aria-[invalid=true]:border-destructive aria-[invalid=true]:enabled:hover:border-destructive',
        className,
      )}
      {...props}
    />
  );
}
