import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Moon, Sun, Languages, ShoppingCart, User, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { Link, useLocation } from 'react-router-dom';

import logo from '../assets/images/milad_water_logo_1778051292291.png';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'en' ? 'bn' : 'en';
    i18n.changeLanguage(nextLang);
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-md">
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
              </svg>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold leading-none text-blue-900 dark:text-blue-400">
                {t('app_name')}
              </h1>
              <span className="text-[10px] uppercase tracking-widest font-semibold text-slate-400">
                Premium Hydration • Sylhet
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex bg-slate-100 dark:bg-gray-800 rounded-lg p-1 text-xs font-medium">
              <button
                onClick={() => i18n.changeLanguage('en')}
                className={cn(
                  "px-3 py-1 rounded transition-all",
                  i18n.language === 'en'
                    ? "bg-white dark:bg-gray-700 shadow-sm text-blue-600 font-bold"
                    : "text-slate-500 hover:text-slate-700"
                )}
              >
                EN
              </button>
              <button
                onClick={() => i18n.changeLanguage('bn')}
                className={cn(
                  "px-3 py-1 rounded transition-all",
                  i18n.language === 'bn'
                    ? "bg-white dark:bg-gray-700 shadow-sm text-blue-600 font-bold"
                    : "text-slate-500 hover:text-slate-700"
                )}
              >
                বাংলা
              </button>
            </div>
            
            <div className="h-8 w-[1px] bg-slate-200 dark:bg-gray-800 mx-2"></div>
            
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-gray-800 text-slate-500 transition-all"
            >
              {isDarkMode ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} />}
            </button>
            
            <Link
              to="/admin"
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-bold text-sm hover:bg-blue-700 transition-all shadow-md shadow-blue-500/10"
            >
              <User size={16} />
              <span>Admin Portal</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              {isDarkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-gray-700" />}
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              <Link
                to="/"
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
              >
                Home
              </Link>
              <button
                onClick={toggleLanguage}
                className="flex items-center w-full px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-300"
              >
                <Languages size={20} className="mr-2" />
                Language: <span className="ml-2 uppercase text-blue-600">{i18n.language}</span>
              </button>
              <Link
                to="/admin"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
              >
                <User size={20} className="mr-2" />
                {t('admin_login')}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
