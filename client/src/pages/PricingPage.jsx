import React, { useState } from "react";

export default function PricingPage({ onBack }) {
  const [billingCycle, setBillingCycle] = useState("monthly");

  const plans = [
    {
      id: "essential",
      name: "Essential Care",
      tagline: "Simple healthcare support for individuals.",
      priceMonthly: 250,
      priceAnnual: 199,
      popular: false,
      perks: [
        "1 tele-consultation per month",
        "10% discount on labs and scans",
        "Digital token queue tracking",
        "Standard support access",
      ],
    },
    {
      id: "professional",
      name: "Professional Health",
      tagline: "Best for families who need regular care.",
      priceMonthly: 499,
      priceAnnual: 399,
      popular: true,
      perks: [
        "Unlimited tele-consultations",
        "20% discount on labs and scans",
        "Priority token booking",
        "1 home sample collection per month",
        "Family medical file access",
      ],
    },
    {
      id: "elite",
      name: "Elite Care",
      tagline: "Premium health support with priority access.",
      priceMonthly: 999,
      priceAnnual: 799,
      popular: false,
      perks: [
        "Unlimited tele-consultations",
        "40% discount on labs and scans",
        "VIP queue priority",
        "Unlimited home sample pickups",
        "Dedicated care manager",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 text-center sm:px-6">
          <button
            onClick={onBack}
            className="mb-8 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            ← Back
          </button>

          <div className="mx-auto max-w-3xl">
            <div className="mb-4 inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
              Dovail Membership
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Simple plans for better healthcare.
            </h1>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Choose a membership plan for faster booking, care support, and
              savings on consultations, labs, and scans.
            </p>

            <div className="mt-8 inline-flex rounded-full border border-slate-200 bg-slate-50 p-1">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                  billingCycle === "monthly"
                    ? "bg-white text-slate-950 shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                Monthly
              </button>

              <button
                onClick={() => setBillingCycle("annual")}
                className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                  billingCycle === "annual"
                    ? "bg-white text-slate-950 shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                Yearly
              </button>
            </div>

            <div className="mt-3 text-sm font-medium text-emerald-700">
              Save up to 20% with yearly billing
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 py-12 sm:px-6 lg:grid-cols-3">
        {plans.map((plan) => {
          const price =
            billingCycle === "monthly" ? plan.priceMonthly : plan.priceAnnual;

          return (
            <article
              key={plan.id}
              className={`relative rounded-3xl border bg-white p-7 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                plan.popular ? "border-blue-500 ring-4 ring-blue-50" : "border-slate-200"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white">
                  Most popular
                </div>
              )}

              <div>
                <h3 className="text-xl font-semibold text-slate-950">
                  {plan.name}
                </h3>

                <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">
                  {plan.tagline}
                </p>

                <div className="mt-6 border-b border-slate-100 pb-6">
                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-semibold tracking-tight text-slate-950">
                      ₹{price}
                    </span>
                    <span className="pb-1 text-sm text-slate-500">/ month</span>
                  </div>

                  {billingCycle === "annual" && (
                    <p className="mt-2 text-sm text-emerald-700">
                      Billed yearly
                    </p>
                  )}
                </div>

                <ul className="mt-6 space-y-4">
                  {plan.perks.map((perk) => (
                    <li key={perk} className="flex gap-3 text-sm text-slate-700">
                      <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-700">
                        ✓
                      </span>
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button className="mt-8 w-full rounded-2xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
                Choose plan
              </button>
            </article>
          );
        })}
      </main>

      <div className="mx-auto max-w-7xl px-4 pb-12 text-center text-sm text-slate-500 sm:px-6">
        Secure checkout. You can upgrade, downgrade, or cancel anytime.
      </div>
    </div>
  );
}