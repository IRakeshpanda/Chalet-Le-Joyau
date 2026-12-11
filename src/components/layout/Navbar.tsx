"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Stay", href: "/#stay" },
  { label: "Hill View Cottage", href: "/properties/hill-view-cottage" },
  { label: "Chalet le Joyau", href: "/properties/chalet-le-joyau" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const overlayRoutes = [
    "/",
    "/properties/hill-view-cottage",
    "/properties/chalet-le-joyau",
  ];

  const isOverlay =
    overlayRoutes.includes(pathname) && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-ink/10 bg-bone/95 shadow-[0_8px_30px_rgba(30,36,33,0.06)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 lg:px-10"
      >
        <Link
          href="/"
          className="group flex flex-col leading-none"
          aria-label="Chalet le Joyau home"
        >
          <span
            className={`font-serif text-xl tracking-tight transition-colors ${
              isOverlay ? "text-bone" : "text-ink"
            }`}
          >
            Chalet le Joyau
          </span>
          <span
            className={`mt-1 text-[10px] uppercase tracking-[0.24em] transition-colors ${
              isOverlay ? "text-bone/60" : "text-ink/50"
            }`}
          >
            Yorkshire Dales
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors ${
                isOverlay
                  ? "text-bone/75 hover:text-bone"
                  : "text-ink/70 hover:text-ink"
              }`}
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/properties/chalet-le-joyau#book"
            className={`border px-5 py-3 text-sm transition-colors ${
              isOverlay
                ? "border-bone/40 text-bone hover:border-bone hover:bg-bone hover:text-ink"
                : "border-ink bg-ink text-bone hover:bg-moss"
            }`}
          >
            Book a stay
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className={`flex h-10 w-10 items-center justify-center border transition-colors lg:hidden ${
            isOverlay ? "border-bone/30 text-bone" : "border-ink/15 text-ink"
          }`}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-20 bottom-0 z-40 bg-bone transition-all duration-300 lg:hidden ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <div className="flex h-full flex-col px-6 pb-10 pt-8">
          <div className="flex flex-col divide-y divide-ink/10 border-y border-ink/10">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-5 font-serif text-3xl text-ink transition-colors hover:text-moss"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <Link
            href="/properties/chalet-le-joyau#book"
            onClick={() => setOpen(false)}
            className="mt-auto block bg-ink px-6 py-4 text-center text-sm text-bone"
          >
            Book a stay
          </Link>
        </div>
      </div>
    </header>
  );
}