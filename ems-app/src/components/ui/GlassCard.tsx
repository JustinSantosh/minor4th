import { cn } from '../../utils/cn';
import { HTMLAttributes } from 'react';

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {}

export function GlassCard({ className, children, ...props }: GlassCardProps) {
  return (
    <div
      className={cn("retro-card p-6", className)}
      {...props}
    >
      {children}
    </div>
  );
}
