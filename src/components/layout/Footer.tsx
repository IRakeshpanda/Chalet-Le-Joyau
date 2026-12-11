import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

const exploreLinks = [
  { label: "Hill View Cottage", href: "/properties/hill-view-cottage" },
  { label: "Chalet le Joyau", href: "/properties/chalet-le-joyau" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact", href: "/contact" },
];

const legalLinks = [
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
  { label: "Cancellation policy", href: "/cancellation" },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-bone">
      <div className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-serif text-3xl text-ink">Chalet le Joyau</p>
            <p className="mt-5 max-w-sm text-sm leading-7 text-ink/60">
              Two quiet escapes in the Yorkshire Dales. Stone, wood, open
              skies, and nowhere to be.
            </p>

            <div className="mt-8 space-y-3 text-sm text-ink/70">
              <a
                href="mailto:hello@example.com"
                className="flex items-center gap-3 transition-colors hover:text-moss"
              >
                <Mail size={16} />
                hello@example.com
              </a>
              <a
                href="tel:+441234567890"
                className="flex items-center gap-3 transition-colors hover:text-moss"
              >
                <Phone size={16} />
                +44 1234 567 890
              </a>
              <p className="flex items-center gap-3">
                <MapPin size={16} />
                Yorkshire Dales, England
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-ink/40">
              Explore
            </p>
            <ul className="mt-5 space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1 text-sm text-ink/70 transition-colors hover:text-ink"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-ink/40">
              Information
            </p>
            <ul className="mt-5 space-y-3">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink/70 transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/properties/chalet-le-joyau#book"
              className="mt-8 inline-flex border-b border-ink pb-1 text-sm text-ink transition-colors hover:border-moss hover:text-moss"
            >
              Check availability
            </Link>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ink/10 pt-6 text-xs text-ink/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Chalet le Joyau. All rights reserved.
          </p>
          <p>Designed and built in the Yorkshire Dales.</p>
        </div>
      </div>
    </footer>
  );
}