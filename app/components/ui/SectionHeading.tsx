import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow && (
        <div className="mb-5 flex items-center gap-3">
          <span className="h-px w-7 bg-indigo-400" />

          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-indigo-300">
            {eyebrow}
          </span>
        </div>
      )}

      <h2 className="text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-zinc-100">
        {title}
      </h2>

      {description && (
        <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-500 sm:text-lg sm:leading-8">
          {description}
        </p>
      )}
    </div>
  );
}