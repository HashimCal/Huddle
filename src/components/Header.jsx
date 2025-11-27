import React from "react";

const Header = () => {
  return (
    <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-soft">
            <span className="text-sm font-semibold tracking-tight">Hu</span>
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-slate-50 sm:text-xl">
              Huddle
            </h1>
            <p className="text-xs text-slate-400 sm:text-sm">
              Instagram DM spam radar for store owners
            </p>
          </div>
        </div>
        <div className="hidden text-xs text-slate-400 sm:block">
          Built for Shopify & Etsy founders running Meta ads
        </div>
      </div>
    </header>
  );
};

export default Header;
