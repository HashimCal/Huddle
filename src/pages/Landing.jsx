import React from "react";
import { Link } from "react-router-dom";

const tiers = [
  {
    name: "Starter",
    price: "Free",
    tagline: "Perfect for solo store owners",
    badge: "Current plan",
    highlight: true,
    description:
      "Paste any DM and instantly see how likely it is to be spam, plus ready-to-send decline replies.",
    features: [
      "Unlimited manual DM checks",
      "Rule-based spam scoring (0–100)",
      "Suggested replies to decline politely",
      "Runs fully in your browser",
      "No signup or Meta API needed"
    ]
  },
  {
    name: "Pro",
    price: "$9 / month",
    tagline: "For growing DTC brands",
    badge: "Coming soon",
    highlight: false,
    description:
      "Save time when your inbox starts filling with agency pitches and course sellers.",
    features: [
      "Saved spam templates & replies",
      "Custom rules for your niche",
      "Export DM screenshots with scores",
      "Priority access to new models",
      "Email support"
    ]
  },
  {
    name: "Agency Shield",
    price: "$29 / month",
    tagline: "For media buyers & agencies",
    badge: "Coming soon",
    highlight: false,
    description:
      "Protect your clients’ inboxes while keeping your team’s outreach separate.",
    features: [
      "Team seats & shared rules",
      "Per-client workspaces",
      "Bulk DM analysis (CSV / copy-paste)",
      "API access once available",
      "Slack support"
    ]
  }
];

const faqs = [
  {
    q: "Is Huddle safe to use with my Instagram DMs?",
    a: "Yes. Right now Huddle runs fully in your browser. You paste text only, and nothing is sent to a server."
  },
  {
    q: "Do you connect directly to Meta or Instagram?",
    a: "Not yet. The current version works by pasting the DM text. Meta API and inbox integrations are on the roadmap."
  },
  {
    q: "Will the free plan always exist?",
    a: "Yes. There will always be a free way for solo store owners to run manual checks on DMs."
  },
  {
    q: "How accurate is the spam score?",
    a: "Huddle looks for specific patterns used by agencies and course sellers: fake urgency, Calendly links, '10x your ROAS', and more. It's opinionated, not perfect—always trust your own judgment."
  }
];

const Landing = () => {
  return (
    <div className="space-y-12 pb-20 pt-6">
      {/* Hero */}
      <section className="mx-auto flex max-w-5xl flex-col gap-8 lg:flex-row lg:items-center">
        <div className="flex-1 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/40 bg-slate-900/70 px-3 py-1 text-[11px] text-brand-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Built for Shopify & Etsy store owners running Meta ads
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">
            Stop wasting time replying to{" "}
            <span className="bg-gradient-to-r from-brand-400 to-brand-200 bg-clip-text text-transparent">
              spam DMs
            </span>
            .
          </h1>
          <p className="max-w-xl text-sm text-slate-300 sm:text-base">
            Huddle scores each Instagram DM for spam, highlights agency-style
            red flags, and gives you copy-paste replies to shut it down
            politely—without burning mental energy.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/app"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-brand-700 px-5 py-2.5 text-sm font-semibold text-slate-50 shadow-soft transition hover:from-brand-400 hover:to-brand-600"
            >
              Launch spam detector
              <span className="text-xs">↗</span>
            </Link>
            <a
              href="#pricing"
              className="text-xs font-medium text-brand-300 hover:text-brand-200"
            >
              View pricing & roadmap →
            </a>
          </div>

          <p className="text-[11px] text-slate-400">
            No signup, no credit card, no Meta API access. Just paste the DM
            text and get an instant read.
          </p>
        </div>

        <div className="flex-1">
          <div className="mx-auto max-w-md rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              What Huddle shows you
            </p>
            <div className="mt-3 space-y-3 text-xs text-slate-200">
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium text-slate-300">
                    Spam probability
                  </span>
                  <span className="text-[11px] font-semibold text-rose-300">
                    82% (High)
                  </span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-slate-800">
                  <div className="h-2 w-[82%] rounded-full bg-gradient-to-r from-rose-500 to-rose-600" />
                </div>
                <ul className="mt-2 flex flex-wrap gap-1.5 text-[10px]">
                  <li className="badge border border-slate-700 bg-slate-900/70 text-slate-200">
                    Calendly link
                  </li>
                  <li className="badge border border-slate-700 bg-slate-900/70 text-slate-200">
                    “10x ROAS” promise
                  </li>
                  <li className="badge border border-slate-700 bg-slate-900/70 text-slate-200">
                    Fake urgency
                  </li>
                </ul>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                <p className="text-[11px] font-semibold text-slate-300">
                  Suggested reply
                </p>
                <p className="mt-1 text-[11px] text-slate-200">
                  “Thanks for reaching out, but I'm not looking for services or
                  coaching at the moment. Please remove me from your outreach
                  list.”
                </p>
                <p className="mt-2 text-[10px] text-brand-300">
                  Huddle gives you 2–3 options you can copy instantly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-5xl space-y-4">
        <div className="space-y-2 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Simple pricing that starts at <span className="text-brand-300">free</span>.
          </h2>
          <p className="text-sm text-slate-400 sm:text-base">
            Use Huddle as a free browser tool today. Upgrade later if you want
            saved rules, teams, or automation.
          </p>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`flex flex-col rounded-2xl border bg-slate-950/60 p-4 shadow-soft ${
                tier.highlight
                  ? "border-brand-500/70"
                  : "border-slate-800"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-slate-50">
                    {tier.name}
                  </h3>
                  <p className="text-[11px] text-slate-400">{tier.tagline}</p>
                </div>
                {tier.badge && (
                  <span className="badge border border-slate-700 bg-slate-900 text-[10px] text-slate-300">
                    {tier.badge}
                  </span>
                )}
              </div>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-xl font-semibold text-slate-50">
                  {tier.price}
                </span>
                {tier.price.includes("$") && (
                  <span className="text-xs text-slate-500">USD</span>
                )}
              </div>
              <p className="mt-2 text-xs text-slate-300">
                {tier.description}
              </p>
              <ul className="mt-3 space-y-1.5 text-[11px] text-slate-300">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-brand-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4">
                {tier.highlight ? (
                  <Link
                    to="/app"
                    className="inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-brand-500 to-brand-700 px-4 py-2 text-xs font-semibold text-slate-50 shadow-soft hover:from-brand-400 hover:to-brand-600"
                  >
                    Use for free now
                  </Link>
                ) : (
                  <button
                    disabled
                    className="inline-flex w-full items-center justify-center rounded-xl border border-slate-800 bg-slate-900 px-4 py-2 text-[11px] font-medium text-slate-500"
                  >
                    Coming soon
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-5xl space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-slate-50">
            Questions store owners usually ask
          </h2>
          <p className="text-xs text-slate-400">
            Short version: Huddle is designed to be safe, simple, and focused on
            real DTC inbox problems.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {faqs.map((item) => (
            <div
              key={item.q}
              className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3"
            >
              <p className="text-xs font-semibold text-slate-100">{item.q}</p>
              <p className="mt-1 text-[11px] text-slate-300">{item.a}</p>
            </div>
          ))}
        </div>

        <p className="text-[11px] text-slate-500">
          Want early access to Pro or Agency plans later? For now, just start
          using the free tool. When we ship paid tiers, they’ll be built for the
          exact problems our earliest users have.
        </p>
      </section>
    </div>
  );
};

export default Landing;
