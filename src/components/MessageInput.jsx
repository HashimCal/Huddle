import React from "react";

const MessageInput = ({ value, onChange, onAnalyze, isAnalyzing }) => {
  const handleKeyDown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      onAnalyze();
    }
  };

  return (
    <section className="flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-soft sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
            Paste Instagram DM
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Paste any DM you received from Instagram, Facebook, or email.
          </p>
        </div>
        <span className="badge bg-slate-800 text-slate-300">
          ⌘ / Ctrl + Enter to analyze
        </span>
      </div>

      <textarea
        className="mt-1 min-h-[180px] w-full resize-none rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-3 text-sm text-slate-50 placeholder:text-slate-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/40"
        placeholder="Example: Hey, I help Shopify stores 10x their ROAS with a proven system. DM me 'READY' and I'll send over a free case study + booking link..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      <div className="flex items-center justify-between">
        <p className="text-xs text-slate-500">
          Huddle runs entirely in your browser. No Meta API access or message
          history is stored.
        </p>
        <button
          onClick={onAnalyze}
          disabled={!value.trim() || isAnalyzing}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-brand-700 px-4 py-2 text-xs font-semibold text-slate-50 shadow-soft transition hover:from-brand-400 hover:to-brand-600 disabled:from-slate-700 disabled:to-slate-800 disabled:text-slate-400 disabled:shadow-none"
        >
          {isAnalyzing ? (
            <>
              <span className="h-3 w-3 animate-spin rounded-full border-2 border-slate-100 border-t-transparent" />
              Analyzing...
            </>
          ) : (
            <>
              <span>Analyze Message</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
};

export default MessageInput;
