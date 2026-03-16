import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Bookmark } from "lucide-react";
import { usePinned } from "@/context/pinned-context";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const { pinned } = usePinned();
  const savedCount = pinned.length;

  const links = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/calendar", label: "Events" },
    { href: "/deals", label: "Deals" },
    { href: "/status", label: "Track Request" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                <circle cx="12" cy="12" r="8" />
                <circle cx="12" cy="12" r="3" />
                <line x1="12" y1="4" x2="12" y2="9" />
                <line x1="12" y1="15" x2="12" y2="20" />
                <line x1="4" y1="12" x2="9" y2="12" />
                <line x1="15" y1="12" x2="20" y2="12" />
                <line x1="6.34" y1="6.34" x2="9.17" y2="9.17" />
                <line x1="14.83" y1="14.83" x2="17.66" y2="17.66" />
                <line x1="6.34" y1="17.66" x2="9.17" y2="14.83" />
                <line x1="14.83" y1="9.17" x2="17.66" y2="6.34" />
              </svg>
            </div>
            <span className="font-display font-bold text-xl text-foreground">Cambridge Connect</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-base font-medium transition-colors hover:text-primary ${
                  location === link.href ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/my-saved"
              data-testid="link-my-saved"
              title="My Saved"
              className={`relative inline-flex items-center justify-center w-10 h-10 rounded-xl border transition-colors
                ${location === "/my-saved"
                  ? "bg-primary/10 border-primary/20 text-primary"
                  : "border-border text-muted-foreground hover:text-primary hover:border-primary/30 hover:bg-primary/5"
                }`}
            >
              <Bookmark className={`w-5 h-5 ${location === "/my-saved" ? "fill-current" : ""}`} />
              {savedCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center leading-none">
                  {savedCount > 99 ? "99+" : savedCount}
                </span>
              )}
            </Link>

            <Link
              href="/get-help"
              className="px-6 py-3 rounded-xl bg-primary text-primary-foreground text-base font-semibold"
            >
              Get Help Now
            </Link>
          </nav>

          {/* Mobile: saved icon + hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/my-saved"
              data-testid="link-my-saved-mobile"
              className="relative p-2 text-muted-foreground hover:text-primary rounded-lg transition-colors"
            >
              <Bookmark className={`h-5 w-5 ${location === "/my-saved" ? "text-primary fill-current" : ""}`} />
              {savedCount > 0 && (
                <span className="absolute top-0.5 right-0.5 min-w-[16px] h-[16px] px-0.5 rounded-full bg-primary text-primary-foreground text-[9px] font-bold flex items-center justify-center leading-none">
                  {savedCount > 99 ? "99+" : savedCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-foreground hover:bg-muted rounded-lg transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden border-b border-border bg-background">
          <div className="px-4 py-4 space-y-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-3 rounded-lg text-lg font-medium ${
                  location === link.href
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/my-saved"
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-2 px-3 py-3 rounded-lg text-lg font-medium ${
                location === "/my-saved"
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <Bookmark className="w-5 h-5" />
              My Saved
              {savedCount > 0 && (
                <span className="ml-auto min-w-[22px] h-[22px] px-1.5 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                  {savedCount}
                </span>
              )}
            </Link>
            <div className="pt-4">
              <Link
                href="/get-help"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center px-6 py-3 rounded-xl bg-primary text-primary-foreground text-lg font-semibold"
              >
                Get Help Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
