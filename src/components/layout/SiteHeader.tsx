import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems, type NavItem } from "../../data/navigation";
import { profile } from "../../data/profile";

function isActive(item: NavItem, pathname: string, hash: string) {
  const [path, anchor] = item.to.split("#");
  if (anchor) return pathname === "/" && hash === `#${anchor}`;
  if (path === "/") return pathname === "/" && !hash;
  return pathname.startsWith(path);
}

export default function SiteHeader() {
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu whenever the route changes.
  useEffect(() => setOpen(false), [pathname, hash]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      // Solid background on purpose: backdrop-filter would become the containing
      // block for the fixed mobile menu and collapse it.
      className={`sticky top-0 z-50 bg-canvas transition-[border-color] duration-200 ${
        scrolled || open ? "border-b border-line" : "border-b border-transparent"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between gap-6">
        <Link to="/" className="group flex items-center gap-2 font-display text-lg font-bold tracking-tight">
          <span aria-hidden className="inline-block size-2.5 rounded-full bg-accent" />
          {profile.name}
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const active = isActive(item, pathname, hash);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-full px-3 py-2 text-[0.9375rem] font-medium transition-colors ${
                      active ? "bg-paper text-accent-strong" : "text-slate hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <a
          href={profile.cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary btn-sm hidden lg:inline-flex"
        >
          View CV
        </a>

        <button
          type="button"
          className="-mr-2 inline-flex size-11 items-center justify-center rounded-full lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Main"
            className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-canvas lg:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            <ul className="container-x flex flex-col py-4">
              {navItems.map((item) => {
                const active = isActive(item, pathname, hash);
                return (
                  <li key={item.to} className="border-b border-line">
                    <Link
                      to={item.to}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between py-4 font-display text-2xl font-semibold ${
                        active ? "text-accent-strong" : "text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="container-x pb-10">
              <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">
                View CV
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
