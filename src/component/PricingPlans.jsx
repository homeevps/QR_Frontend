"use client";

import React from "react";

const plans = [
  {
    label: "NutriGrow Starter • 20% OFF",
    description:
      "Great for families trying NutriGrow Shake for the first time with 1 glass a day for your child.",
    price: "₹899",
    frequency: "/month",
    discountTag: "Save 20% on your first pack",
    color: "bg-[#F7E37C]",
    textColor: "text-black",
    features: [
      "1 NutriGrow Shake serving per day",
      "Balanced vitamins and minerals for daily nutrition",
      "Supports energy and concentration during school",
    //   "Easy-to-mix formula, ready in under 1 minute",
    //   "Starter recipe guide for breakfast and snacks",
    //   "Email reminders so you never miss a serving",
    ],
  },
  {
    label: "NutriGrow Pro • 50% OFF",
    description:
      "Best for active kids who need extra support for growth, immunity, and busy schedules.",
    price: "₹1,499",
    frequency: "/month for first 3 months",
    discountTag: "Intro Pro Plan 50% OFF",
    color: "bg-[#4837FF]",
    textColor: "text-white",
    features: [
      "2 NutriGrow Shake servings per day",
      "High-quality protein to support healthy growth",
      "Key nutrients to help support immunity and bone health",
    //   "Weekly meal ideas to pair with NutriGrow Shake",
    //   "Growth check-in sheet for parents",
    //   "Priority email support from the NutriGrow team",
    ],
  },
  {
    label: "NutriGrow Family • 80% OFF",
    description:
      "Designed for families who want NutriGrow Shake for both kids and parents in one simple plan.",
    price: "₹1,999",
    frequency: "/month for first 2 months",
    discountTag: "Family Plan 80% OFF",
    color: "bg-[#FCA652]",
    textColor: "text-black",
    features: [
      "NutriGrow Shake servings for up to 3 family members",
      "Supports muscle recovery, immunity, and daily energy",
      "Family-friendly flavours kids and adults enjoy",
    //   "Printable family habit tracker for water and nutrition",
    //   "Access to monthly live Q&A with a nutrition expert",
    //   "Flexible servings for school tiffin, evening snack, or post-workout",
    ],
  },
];


export default function PricingPlans() {
  return (
    <section className="w-full py-16 flex flex-col items-center bg-white">
      <h2 className="text-3xl md:text-6xl font-semibold text-center mb-10 text-gray-900">
        Pick the plan that <br />
        unlocks your{" "}
        <span className="font-serif italic text-indigo-600">
          design NutriGrow
        </span>
      </h2>

      <div className="flex flex-col md:flex-row gap-8 justify-center w-full max-w-8xl px-6 h-[400px]">
        {plans.map((plan) => (
          <div
            key={plan.label}
            className={`flex flex-col md:flex-row rounded-xl p-8 w-full md:w-1/2 transition-shadow shadow-md ${plan.color} ${plan.textColor}`}
          >
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-block px-4 py-1 rounded-full bg-black/80 text-white text-xs font-semibold">
                  {plan.label}
                </span>
            
              </div>

              <p className="opacity-80 mb-6 text-sm">{plan.description}</p>

              <div className="text-3xl md:text-4xl font-bold mb-1">
                {plan.price}
              </div>
              <div className="mb-4 text-sm md:text-base">{plan.frequency}</div>

              <button className="bg-white text-black flex items-center px-6 py-2 rounded-full text-sm font-medium gap-2 shadow hover:bg-gray-200 transition mt-2 w-max">
                Lock this offer
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-black text-white">
                  <svg
                    width={14}
                    height={14}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </button>
            </div>

            <div className="flex-1 mt-6 md:mt-0 md:ml-8">
              <div className="text-md font-semibold mb-2">What’s included</div>
              <ul className="text-black space-y-2">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-green-600 text-lg font-bold">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
