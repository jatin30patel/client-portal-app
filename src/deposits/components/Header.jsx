import React from 'react';
import { useTheme } from '../../context/ThemeContext'; // Import your hook

const Header = ({ bankName }) => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    /* 'sticky top-0' keeps the header fixed at the top while scrolling */
    <header className="sticky top-0 z-50 w-full transition-colors duration-300 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Left Side: Dynamic Bank Name */}
        <div className="flex items-center gap-3">
          <div className="w-2 h-8 bg-indigo-600 rounded-full"></div>
          <span className="text-gray-900 dark:text-white font-black text-2xl tracking-tighter truncate max-w-[200px] md:max-w-md">
            {bankName || "Investments"}
          </span>
        </div>

        {/* Right Side: Actions & Logo */}
        <div className="flex items-center gap-4 md:gap-8">
          
          {/* Theme Toggle Button */}
          <button 
            onClick={toggleTheme}
            className="p-2.5 rounded-xl bg-gray-100 dark:bg-slate-800 hover:ring-2 ring-indigo-400 transition-all text-xl"
            aria-label="Toggle Theme"
          >
            {isDarkMode ? '☀️' : '🌙'}
          </button>

          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-indigo-600 dark:text-indigo-400 font-black text-2xl tracking-tighter">
              TULIP
            </span>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;