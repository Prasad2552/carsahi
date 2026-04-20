"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const isActive = (p) => pathname === p;

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[var(--bg)]/75 border-b border-[var(--line)]">
      <nav className="max-w-[1240px] mx-auto px-6 md:px-10 h-[68px] flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <LogoMark />
          <span className="font-display text-[22px] font-medium tracking-tightest text-ink-900 leading-none">
            CarSahi
          </span>
          <span className="eyebrow hidden sm:inline-block ml-1 translate-y-[1px]">
            ·&nbsp;IN
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/"
            className={`text-sm transition-colors ${
              isActive("/") ? "text-ink-900" : "text-ink-500 hover:text-ink-900"
            }`}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={`text-sm transition-colors ${
              isActive("/about") ? "text-ink-900" : "text-ink-500 hover:text-ink-900"
            }`}
          >
            How it works
          </Link>
          <Link href="/questionnaire" className="btn-primary !py-2.5 !px-5 text-sm">
            Find my car
            <Arrow />
          </Link>
        </div>

        <Link href="/questionnaire" className="md:hidden btn-primary !py-2 !px-4 text-[13px]">
          Find my car
        </Link>
      </nav>
    </header>
  );
}

function LogoMark() {
  return (
    <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-ink-900 text-[var(--bg)] transition-transform duration-500 group-hover:rotate-[360deg]">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 14l2-5a3 3 0 013-2h6a3 3 0 013 2l2 5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="7" cy="15" r="2" fill="currentColor" />
        <circle cx="17" cy="15" r="2" fill="currentColor" />
      </svg>
    </span>
  );
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
