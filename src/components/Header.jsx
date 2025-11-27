import React from "react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();

  const isAppRoute = location.pathname === "/app";

  return (
    <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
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
        </Link>

        <nav className="flex items-center gap-3 text-xs">
          <Link
            to="/"
            className={`hidden sm:inline text-xs font-medium ${
              !isAppRoute ? "text-slate-100" : "text-slate-400"
            } hover:text-slate-50`}
          >
            Home
          </Link>
          <a
            href="/#pricing"
            className="hidden text-xs font-medium text-slate-400 hover:text-slate-100 sm:inline"
          >
            Pricing
          </a>
          <Link
            to="/app"
            className={`inline-flex items-center rounded-xl px-3 py-1.5 text-xs font-semibold ${
              isAppRoute
                ? "border border-slate-700 bg-slate-900 text-slate-100"
                : "bg-gradient-to-r from-brand-500 to-brand-700 text-slate-50 shadow-soft hover:from-brand-400 hover:to-brand-600"
            }`}
          >
            {isAppRoute ? "Spam detector" : "Open app"}
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
