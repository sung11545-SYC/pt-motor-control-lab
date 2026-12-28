import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

interface CollapsibleSectionProps {
  title: React.ReactNode;
  badge?: React.ReactNode;
  icon?: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
  headerClassName?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}

export const CollapsibleSection: React.FC<CollapsibleSectionProps> = ({
  title,
  badge,
  icon,
  defaultOpen = false,
  className = '',
  headerClassName = '',
  bodyClassName = '',
  children,
}) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div
      className={`rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] overflow-hidden ${className}`}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`flex min-h-[42px] w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs transition hover:bg-[#efeae0]/70 ${headerClassName}`}
      >
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
          {icon && <span className="shrink-0">{icon}</span>}
          <span className="font-bold text-[#1a2332]">{title}</span>
          {badge}
        </div>
        <span className="inline-flex shrink-0 items-center gap-0.5 font-mono text-[10px] font-bold text-[#4e5b6e]">
          <span className="hidden sm:inline">{open ? '收合' : '展開'}</span>
          {open ? (
            <ChevronDown className="h-4 w-4 text-[#0d9488]" />
          ) : (
            <ChevronRight className="h-4 w-4 text-[#7b8696]" />
          )}
        </span>
      </button>
      {open && (
        <div className={`border-t border-[#e6dfce] px-3 py-2.5 text-xs ${bodyClassName}`}>
          {children}
        </div>
      )}
    </div>
  );
};
