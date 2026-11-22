import { Link } from "react-router";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary";

interface ButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  variant?: ButtonVariant;
  className?: string;
}

export default function Button({
  children,
  to,
  href,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const styles =
    variant === "primary"
      ? `
        bg-indigo-500
        text-white
        hover:bg-indigo-400
        hover:shadow-[0_0_30px_rgba(99,102,241,0.2)]
      `
      : `
        border border-zinc-700
        bg-zinc-900/50
        text-zinc-100
        hover:border-zinc-500
        hover:bg-zinc-800
      `;

  const classes = `
    group
    inline-flex
    min-h-12
    items-center
    justify-center
    rounded-lg
    px-5
    text-sm
    font-medium
    transition-all
    duration-300
    ${styles}
    ${className}
  `;

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes}>
      {children}
    </button>
  );
}