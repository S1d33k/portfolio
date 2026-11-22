import { NavLink } from "react-router";
import { navigation, cvLink } from "../../data/navigation";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileNav({
  open,
  onClose,
}: MobileNavProps) {
  return (
    <div
      className={`
        fixed
        inset-0
        z-40
        bg-[#09090b]
        pt-24
        transition-all
        duration-300
        md:hidden
        ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-4 opacity-0"
        }
      `}
    >
      <nav className="mx-auto flex max-w-[1180px] flex-col px-6">
        {navigation.map((item, index) => (
          <NavLink
            key={item.href}
            to={item.href}
            end={item.href === "/"}
            onClick={onClose}
            className={({ isActive }) =>
              `
              border-b border-zinc-800/70
              py-5
              text-2xl
              font-medium
              transition-all
              duration-300
              ${
                isActive
                  ? "text-white"
                  : "text-zinc-600 hover:text-zinc-200"
              }
              ${open ? "translate-x-0" : "-translate-x-4"}
              `
            }
            style={{
              transitionDelay: open
                ? `${index * 40}ms`
                : "0ms",
            }}
          >
            {item.label}
          </NavLink>
        ))}

        {/* Mobile actions */}
        <div className="mt-10 flex flex-col gap-3">
          <a
            href={cvLink.href}
            target="_blank"
            rel="noreferrer"
            onClick={onClose}
            className="flex h-12 items-center justify-center rounded-lg border border-indigo-400/40 bg-indigo-500/10 font-medium text-indigo-200 transition hover:border-indigo-400/70 hover:bg-indigo-500/20 hover:text-white"
          >
            {cvLink.label}
          </a>

          <NavLink
            to="/contact"
            onClick={onClose}
            className="flex h-12 items-center justify-center rounded-lg bg-indigo-500 font-medium text-white transition hover:bg-indigo-400"
          >
            Let's talk
          </NavLink>
        </div>
      </nav>
    </div>
  );
}