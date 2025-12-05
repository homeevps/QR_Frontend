"use client";

import Link from "next/link";
import { useState } from "react";

const navItems = [
  { label: "Dashboard", href: "#" },
  { label: "Plans", href: "#" },
  { label: "Resources", href: "#" },
  { label: "Community", href: "#" },
  { label: "Blog", href: "#" },
];

export default function Header() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <header className="w-full bg-gradient-to-r from-[#bf37f5] via-[#5204ef] to-[#bf37f5] text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Left logo */}
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight flex items-center gap-2"
        >
          <span className="h-8 w-8 rounded-xl bg-white/15 flex items-center justify-center text-sm font-semibold">
            NG
          </span>
          <span>NutriGrow</span>
        </Link>

        {/* Center nav */}
        <nav className="hidden gap-6 text-sm md:flex">
          {navItems.map((item, index) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => setOpenIndex(index)}
              onMouseLeave={() => setOpenIndex(null)}
            >
              <button className="flex items-center gap-1 font-medium hover:text-cyan-200 transition-colors">
                <span>{item.label}</span>
                <span className="text-xs">▾</span>
              </button>

              {/* Simple dropdown placeholder */}
              {openIndex === index && (
                <div className="absolute left-0 mt-3 w-56 rounded-lg bg-white/95 p-3 text-xs text-slate-800 shadow-lg backdrop-blur">
                  <p className="font-semibold mb-1">Coming soon</p>
                  <p>Dropdown content for {item.label} will appear here.</p>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right side: small brand + CTA */}
        <div className="flex items-center gap-4">
          <div className="hidden flex-col items-end text-[10px] leading-tight sm:flex">
            <span className="font-semibold uppercase tracking-[0.12em] text-white/80">
              Powered by
            </span>
            <span className="rounded border border-white/30 px-2 py-1 text-[10px] mt-1">
              HealthLabs
            </span>
          </div>

          <button className="rounded-full bg-[#bf37f5] px-5 py-2 text-sm font-semibold text-slate-900 shadow-md hover:bg-cyan-300 active:bg-cyan-200 transition-colors">
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
}
