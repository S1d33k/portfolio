import { Menu, X } from "lucide-react";
import { NavLink } from "react-router";
import { useState } from "react";
import MobileNav from "./MobileNav";
import { navigation, cvLink } from "../../data/navigation";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-zinc-800/70 bg-[#09090b]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-[1180px] items-center justify-between px-5 sm:px-6 lg:px-8">
          {/* Logo */}
          <NavLink
            to="/"
            onClick={() => setMobileOpen(false)}
            className="group flex items-center gap-3"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-indigo-400/30 bg-indigo-500/10 font-mono text-xs text-indigo-300 transition group-hover:border-indigo-400/60">
              AS
            </span>

            <span className="text-sm font-semibold tracking-tight text-zinc-100">
              Abubakar Sadiq
            </span>
          </NavLink>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-7 md:flex">
            {navigation.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                end={item.href === "/"}
                className={({ isActive }) =>
                  `
                  relative py-2 text-sm transition-colors
                  ${
                    isActive
                      ? "text-zinc-100"
                      : "text-zinc-500 hover:text-zinc-200"
                  }
                  `
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}

                    <span
                      className={`
                        absolute
                        -bottom-0.5
                        left-0
                        h-px
                        bg-indigo-400
                        transition-all
                        duration-300
                        ${
                          isActive
                            ? "w-full opacity-100"
                            : "w-0 opacity-0"
                        }
                      `}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-2 md:flex">
            {/* CV */}
            <a
              href={cvLink.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-10 items-center rounded-lg border border-indigo-400/40 bg-indigo-500/10 px-4 text-sm font-medium text-indigo-200 transition-all duration-300 hover:border-indigo-400/70 hover:bg-indigo-500/20 hover:text-white"
            >
              {cvLink.label}
            </a>

            {/* Contact */}
            <NavLink
              to="/contact"
              className="inline-flex min-h-10 items-center rounded-lg border border-zinc-700 bg-zinc-900/60 px-4 text-sm font-medium text-zinc-200 transition-all duration-300 hover:border-zinc-500 hover:bg-zinc-800"
            >
              Let's talk
            </NavLink>
          </div>

          {/* Mobile button */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((value) => !value)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 text-zinc-300 transition hover:border-zinc-600 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </header>

      <MobileNav
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
    </>
  );
}