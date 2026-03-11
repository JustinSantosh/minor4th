import React from 'react';
import { cn } from '../../utils/cn';

type Status = 'blue' | 'amber' | 'indigo' | 'emerald' | 'rose' | 'slate';

interface StatusPillProps extends React.HTMLAttributes<HTMLSpanElement> {
  status?: Status;
}

export function StatusPill({ status = 'slate', className, children, ...props }: StatusPillProps) {
  const colorMap: Record<Status, string> = {
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    amber: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    indigo: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    rose: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    slate: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
  };

  return (
    <span
      className={cn(
        "px-2.5 py-0.5 rounded-full text-xs font-medium border inline-flex items-center gap-1.5",
        colorMap[status],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
