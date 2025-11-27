import React from "react";

const EXAMPLES = [
  {
    label: "Agency cold pitch",
    text: "Hey! I help Shopify brands 10x their ROAS with a proven system. We work with brands like GymShark and FashionNova. DM me 'READY' and I'll send a free case study + Calendly link to book a call 🚀"
  },
  {
    label: "Course seller",
    text: "Hi there! I'm running a free training on how to scale your Shopify store to 6 figures/month. Limited spots and it's completely free. Message me 'COURSE' and I'll send you the link."
  },
  {
    label: "Generic growth promise",
    text: "Hey, I noticed you're running Meta ads. My agency guarantees results or you don't pay. We specialize in scaling ecom stores like yours with a proven system. Want to hop on a quick call?"
  },
  {
    label: "Link-only DM",
    text: "Hey check this out, it will 10x your sales: https://calendly.com/growth-agency/demo"
  },
  {
    label: "Legit customer DM",
    text: "Hi! I saw your ad on Instagram and I had a quick question about shipping times to Canada. How long does delivery usually take?"
  },
  {
    label: "Influencer collab maybe legit",
    text: "Hello, I run a small TikTok page reviewing Shopify brands. I love your products and wanted to ask if you ever collaborate with creators. No pressure, just thought I'd reach out."
  },
  {
    label: "Fake partnership spam",
    text: "We partner with Shopify brands to 10x revenue in 90 days. We have a case study showing $300k in 3 months for a store just like yours. Reply 'INFO' and I'll send details and a booking link."
  },
  {
    label: "Emoji heavy agency pitch",
    text: "Hey 👋 I help Etsy & Shopify sellers blow up their sales with Meta ads 🚀 Want a free audit of your ad account? Just DM me 'AUDIT' and I'll send over a quick Loom video + call link 😄"
  }
];

const ExampleMessages = ({ onUseExample }) => {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
            Example messages
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Click any example to load it into the analyzer.
          </p>
        </div>
        <span className="badge bg-slate-900 text-slate-400">
          5 spam • 3 legit-ish
        </span>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {EXAMPLES.map((example, idx) => (
          <button
            key={idx}
            onClick={() => onUseExample(example.text, true)}
            className="group flex flex-col items-start gap-1 rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-left text-xs text-slate-300 hover:border-brand-500/60 hover:bg-slate-900"
          >
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-200">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-500 group-hover:bg-brand-400" />
              {example.label}
            </span>
            <span className="line-clamp-3 text-[11px] text-slate-400">
              {example.text}
            </span>
            <span className="mt-1 text-[10px] text-brand-400 group-hover:text-brand-300">
              Click to analyze →
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ExampleMessages;
