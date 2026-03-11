import React from 'react';
import { cn } from '../../utils/cn';

interface BudgetProgressProps {
  total: number;
  spent: number;
  label: string;
  className?: string;
  formatter?: (val: number) => string;
}

export function BudgetProgress({ 
  total, 
  spent, 
  label, 
  className,
  formatter = (v) => `$${v.toLocaleString()}`
}: BudgetProgressProps) {
  const percentage = total > 0 ? Math.min(Math.round((spent / total) * 100), 100) : 0;
  const isOverBudget = spent > total;

  return (
    <div className={cn("w-full", className)}>
      <div className="flex justify-between items-end mb-2">
        <div>
          <h4 className="text-sm font-medium text-slate-400">{label}</h4>
          <div className="text-2xl font-bold mt-1 text-slate-100">
            {formatter(spent)}
            <span className="text-sm font-normal text-slate-500 ml-2">
              / {formatter(total)}
            </span>
          </div>
        </div>
        <div className={cn(
          "text-sm font-medium",
          isOverBudget ? "text-rose-400" : "text-emerald-400"
        )}>
          {percentage}%
        </div>
      </div>
      <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
        <div 
          className={cn(
            "h-2.5 rounded-full transition-all duration-500 ease-in-out",
            isOverBudget ? "bg-rose-500" : "bg-emerald-500"
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
