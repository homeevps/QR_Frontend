"use client";

import Image from "next/image";

export default function GrowthHero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-r from-slate-50 via-white to-sky-50 px-4 py-10">
      <div className="max-w-6xl w-full rounded-3xl bg-white shadow-xl overflow-hidden flex flex-col md:flex-row">
        {/* Left: image */}
        <div className="relative md:w-1/2 w-full h-72 md:h-auto">
          <Image
            src="/family-participating-cooking-class-focused-nutritious-balanced-meals_1314467-23856.avif" // change to your image path
            alt="Parent and child enjoying a healthy drink"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Right: content */}
        <div className="md:w-1/2 w-full p-8 md:p-12 flex flex-col justify-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-sky-900 leading-snug mb-4">
            Your Family’s Daily Nutrition Coach
          </h2>

          <p className="text-slate-600 text-sm md:text-base mb-4">
            NutriGrow Shake is crafted with balanced protein, essential vitamins,
            and minerals to support active kids and busy parents every day.
          </p>

          <ul className="space-y-2 text-sm md:text-base text-slate-700 mb-6">
            <li>✓ 25+ key nutrients for everyday energy and focus.</li>
            <li>✓ No added preservatives and low added sugar.</li>
            <li>✓ Quick to prepare, perfect for breakfast or after school.</li>
          </ul>

          <button className="self-start rounded-full bg-sky-700 px-8 py-3 text-sm md:text-base font-semibold text-white shadow-md hover:bg-sky-800 transition-colors">
            LEARN MORE
          </button>
        </div>
      </div>
    </section>
  );
}
