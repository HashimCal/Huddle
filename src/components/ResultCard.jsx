import React from "react";

const riskStyles = {
  low: {
    badge: "bg-emerald-500/10 text-emerald-300 border border-emerald-500/40",
    bar: "bg-gradient-to-r from-emerald-500 to-emerald-400"
  },
  medium: {
    badge: "bg-amber-500/10 text-amber-300 border border-amber-500/40",
    bar: "bg-gradient-to-r from-amber-400 to-amber-500"
  },
  high: {
    badge: "bg-rose-500/10 text-rose-300 border border-rose-500/40",
    bar: "bg-gradient-to-r from-rose-500 to-rose-600"
  }
};

const ResultCard = ({ analysis, hasAnalyzed, originalMessage }) => {
  const handleCopy = (text) => {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(text).catch(() => {});
  };

  if (!hasAnalyzed) {
    return (
      <section className="flex flex-col justify-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 p-4 text-center text-sm text-slate-400 sm:p-6">
        <p className="font-medium text-slate-300">
          Run your first scan to see if a DM is spam.
        </p>
        <p className="mt-2 text-xs text-slate-500">
          Huddle will score the message, highlight spam indicators, and give you
          ready-to-send responses to politely decline.
        </p>
      </section>
    );
  }

  if (!analysis) return null;

  const style = riskStyles[analysis.riskLevel] ?? riskStyles.low;

  return (
    <section className="flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-soft sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
            Spam Assessment
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Huddle’s rule-based engine checks for common agency & course-seller
            patterns in your DM.
          </p>
        </div>
        <span className={`badge ${style.badge}`}>
          {analysis.riskLabel}
        </span>
      </div>

      {/* Score bar */}
      <div className="mt-2">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>Spam probability</span>
          <span className="font-semibold text-slate-100">
            {analysis.score}%
          </span>
        </div>
        <div className="mt-2 h-2 rounded-full bg-slate-800">
          <div
            className={`h-2 rounded-full ${style.bar} transition-all`}
            style={{ width: `${analysis.score}%` }}
          />
        </div>
      </div>

      {/* Explanation */}
      <div className="mt-3 rounded-xl bg-slate-900/80 p-3 text-xs text-slate-300">
        <p>{analysis.explanation}</p>
      </div>

      {/* Indicators */}
      <div className="mt-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          Spam indicators found
        </p>
        {analysis.indicators.length === 0 ? (
          <p className="mt-1 text-xs text-slate-500">
            No strong spam indicators were triggered. This message may still be
            promotional, so rely on your own judgment.
          </p>
        ) : (
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {analysis.indicators.map((indicator, idx) => (
              <li
                key={`${indicator.label}-${idx}`}
                className="badge border border-slate-700 bg-slate-900/80 text-[11px] text-slate-200"
              >
                {indicator.label}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Suggested responses */}
      <div className="mt-3 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          Suggested replies
        </p>
        <div className="space-y-2">
          {analysis.suggestedResponses.map((resp, idx) => (
            <div
              key={idx}
              className="flex items-start justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/70 p-2.5"
            >
              <div>
                <p className="text-xs font-semibold text-slate-200">
                  {resp.title}
                </p>
                <p className="mt-1 text-xs text-slate-300">{resp.text}</p>
              </div>
              <button
                onClick={() => handleCopy(resp.text)}
                className="rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-[10px] font-medium text-slate-300 hover:bg-slate-800"
              >
                Copy
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Raw message snippet */}
      {originalMessage && (
        <div className="mt-3 rounded-lg border border-slate-800 bg-slate-950/60 p-2.5">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
            Message analyzed
          </p>
          <p className="mt-1 line-clamp-4 text-xs text-slate-300">
            {originalMessage}
          </p>
        </div>
      )}
    </section>
  );
};

export default ResultCard;
