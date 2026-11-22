import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
}

export default function Badge({
  children,
}: BadgeProps) {
  return (
    <span
      className="
        inline-flex
        max-w-full
        items-center
        gap-2
        rounded-full
        border
        border-white/10
        bg-white/[0.03]
        px-3
        py-1.5
        text-[10px]
        font-medium
        uppercase
        tracking-[0.16em]
        text-white/50
        sm:text-xs
        sm:tracking-[0.18em]
      "
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />

      <span className="truncate">
        {children}
      </span>
    </span>
  );
}