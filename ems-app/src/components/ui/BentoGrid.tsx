import React from 'react';
import { cn } from '../../utils/cn';

interface BentoGridProps extends React.HTMLAttributes<HTMLDivElement> {}

export function BentoGrid({ className, children, ...props }: BentoGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5 auto-rows-[minmax(180px,auto)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function BentoItem({ className, children, ...props }: BentoGridProps) {
  return (
    <div
      className={cn("col-span-1 md:col-span-1 rounded-xl overflow-hidden", className)}
      {...props}
    >
      {children}
    </div>
  );
}
