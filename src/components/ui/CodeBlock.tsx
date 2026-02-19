"use client";

import { cn } from "@/utils/cn";

export function CodeBlock({
  children,
  className,
  label,
}: {
  children: string;
  className?: string;
  label?: string;
}) {
  return (
    <div className={cn("rounded-lg border border-slate-700 bg-slate-900", className)}>
      {label && (
        <div className="border-b border-slate-700 px-4 py-2 text-xs font-medium text-slate-400">
          {label}
        </div>
      )}
      <pre className="overflow-x-auto p-4 text-sm leading-relaxed text-slate-200">
        <code>{children}</code>
      </pre>
    </div>
  );
}
