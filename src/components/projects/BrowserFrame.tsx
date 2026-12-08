import type { ReactNode } from "react";

interface Props {
  /** Text shown in the address bar. */
  address?: string;
  children: ReactNode;
  className?: string;
}

/** A minimal browser window used to present storefront and app screenshots. */
export default function BrowserFrame({ address, children, className = "" }: Props) {
  return (
    <div
      className={`overflow-hidden rounded-[var(--radius-frame)] border border-raised bg-band shadow-[0_12px_32px_-20px_rgba(16,24,40,0.35)] ${className}`}
    >
      <div className="flex h-8 items-center gap-3 border-b border-raised bg-band px-3" aria-hidden>
        <span className="flex gap-1.5">
          <span className="size-2 rounded-full bg-slate/25" />
          <span className="size-2 rounded-full bg-slate/25" />
          <span className="size-2 rounded-full bg-slate/25" />
        </span>
        {address && (
          <span className="min-w-0 flex-1 truncate rounded-md bg-canvas px-2 py-0.5 text-center text-[0.72rem] text-slate">
            {address}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}
