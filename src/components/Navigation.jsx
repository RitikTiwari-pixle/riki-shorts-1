import { Menu, X, UserCircle2 } from "lucide-react";
import { useState } from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Videos", href: "#videos" },
  { label: "curses", href: "#curses" },
  { label: "Community", href: "#community" },
];

export default function Navigation({ userLabel, isLoggedIn, onAuthClick }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-yellow-500/20 bg-black/70 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#home" className="text-xl font-black text-accent tracking-wide">
          Riki
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="nav-link text-sm font-semibold text-gray-200 transition hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <div className="flex items-center gap-2 rounded-full border border-yellow-500/30 bg-black/40 px-3 py-1 text-xs text-gray-300">
            <UserCircle2 size={16} className="text-accent icon-glow" />
            <span>{userLabel}</span>
          </div>
          <button onClick={onAuthClick} className="btn-secondary text-xs">
            {isLoggedIn ? "Switch User" : "Sign In"}
          </button>
        </div>

        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className="rounded-full border border-yellow-500/30 bg-black/50 p-2 text-accent md:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={18} className="icon-glow" /> : <Menu size={18} className="icon-glow" />}
        </button>
      </nav>

      {isOpen && (
        <div className="md:hidden">
          <div className="mx-4 mb-4 rounded-2xl border border-yellow-500/20 bg-black/80 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-gray-300">
                <UserCircle2 size={16} className="text-accent icon-glow" />
                {userLabel}
              </div>
              <button
                onClick={onAuthClick}
                className="rounded-full border border-accent px-3 py-1 text-xs font-semibold text-accent transition hover:bg-accent hover:text-black"
              >
                {isLoggedIn ? "Switch" : "Sign In"}
              </button>
            </div>
            <div className="mt-4 grid gap-3">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="rounded-lg border border-transparent px-3 py-2 text-sm font-semibold text-gray-200 transition hover:border-accent hover:text-accent"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
