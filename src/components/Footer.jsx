import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-slate-900 bg-slate-950/80">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>
          Huddle is an experimental tool. Always double-check before blocking or
          replying to anyone.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-[11px] text-slate-500">
            Future roadmap: Chrome extension • Meta API integration • History &
            custom rules
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
