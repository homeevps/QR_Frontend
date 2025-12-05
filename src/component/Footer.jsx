"use client";

import Link from "next/link";

const footerLinks = [
  {
    title: "Product Suite",
    items: ["NutriGrow Shake", "NutriGrow Bars", "Family Plans"],
  },
  {
    title: "For Parents",
    items: ["Growth Tracker", "Lunchbox Ideas", "Sleep & Routine"],
  },
  {
    title: "For Kids",
    items: ["Fun Recipes", "Activity Challenges", "Rewards Club"],
  },
  {
    title: "Support",
    items: ["Help Center", "FAQs", "Report an Issue"],
  },
  {
    title: "Company",
    items: ["About NutriLabs", "Careers", "Press"],
  },
  {
    title: "Resources",
    items: ["Blog", "Research Library", "Community Stories"],
  },
];

export default function Footer() {
  return (
    <footer className="mt-16 bg-gradient-to-b from-[#b6199e] via-[#3d0254] to-[#3d0254] text-white">
      {/* Top bar */}
      <div className="border-b border-white/10 px-6 py-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1 text-sm">
            <p className="font-semibold">Call Our Wellness Line:</p>
            <p className="text-teal-200 text-base">+91-800-123-9876</p>
          </div>
          <div className="space-y-1 text-sm">
            <p className="font-semibold">Monday – Saturday</p>
            <p className="text-teal-200">9:00am – 8:00pm (excluding public holidays)</p>
          </div>
          <button className="self-start rounded-full bg-teal-400 px-6 py-2 text-sm font-semibold text-slate-900 shadow-md hover:bg-teal-300">
            CHAT NOW
          </button>
        </div>
      </div>

      {/* Columns */}
      <div className="px-6 py-10">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3 lg:grid-cols-6 text-sm">
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="mb-3 text-[13px] font-semibold uppercase tracking-wide text-teal-200">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.items.map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-[13px] text-slate-100/90 hover:text-teal-300"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 px-6 py-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between text-xs text-slate-100/80">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-[11px] font-bold">
              NL
            </div>
            <div className="leading-tight">
              <p className="font-semibold text-sm">NutriLabs</p>
              <p>Fueling smarter, healthier families.</p>
            </div>
          </div>

          {/* Social + links */}
          <div className="flex flex-col gap-3 md:items-end md:text-right">
            <div className="flex items-center gap-3">
              <span className="text-[11px] tracking-wide">STAY CONNECTED</span>
              <div className="flex gap-2">
                <button className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20">
                  F
                </button>
                <button className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20">
                  I
                </button>
                <button className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20">
                  X
                </button>
              </div>
            </div>
            <div className="flex flex-wrap justify-start gap-4 md:justify-end">
              <Link href="#" className="hover:text-teal-300">
                Sitemap
              </Link>
              <Link href="#" className="hover:text-teal-300">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-teal-300">
                Terms of Use
              </Link>
              <Link href="#" className="hover:text-teal-300">
                Contact Us
              </Link>
            </div>
            <p className="text-[11px] text-slate-300/80">
              © {new Date().getFullYear()} NutriLabs. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
