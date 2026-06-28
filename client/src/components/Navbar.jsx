import React from 'react';
import { FiMenu, FiMoon, FiSun, FiCheckSquare } from 'react-icons/fi';

export default function Navbar({ onToggleSidebar, darkMode, onToggleDarkMode }) {
  return (
    <header className="sticky top-0 z-30 glass border-b border-slate-200/60 dark:border-slate-700/60">
      <div className="flex items-center justify-between px-4 sm:px-6 py-3.5">
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition"
            aria-label="Toggle sidebar"
          >
            <FiMenu size={20} />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-blue-400 flex items-center justify-center text-white shadow-soft">
              <FiCheckSquare size={18} />
            </div>
            <span className="font-bold text-lg tracking-tight hidden sm:block">
              Task Tracker <span className="text-primary">Pro</span>
            </span>
          </div>
        </div>

        <button
          onClick={onToggleDarkMode}
          className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition"
          aria-label="Toggle dark mode"
        >
          {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
        </button>
      </div>
    </header>
  );
}
