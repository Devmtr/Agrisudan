import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Globe, Sprout } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export default function Header({ activeTab, setActiveTab, darkMode, setDarkMode }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Monitor scroll for sticky navbar visual enhancement
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', labelAr: 'الرئيسية', labelEn: 'Home' },
    { id: 'crops', labelAr: 'دليل المحاصيل', labelEn: 'Crops Directory' },
    { id: 'users', labelAr: 'البوابة الرقمية', labelEn: 'Digital Portal' },
    { id: 'static', labelAr: 'عن المنصة وبوابات الدعم', labelEn: 'About & Support' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 w-full ${
        isScrolled
          ? 'bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md shadow-sm border-b border-zinc-200/50 dark:border-zinc-800/50'
          : 'bg-white dark:bg-zinc-950 border-b border-zinc-100 dark:border-zinc-900'
      }`}
      id="main-app-header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Right side: Brand Logo & Title (Arabic reading direction) */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="flex items-center gap-3 select-none">
              
              {/* Wheat spike (سنبلة) logo icon in identity colors (#F7941E & #FBB040) */}
              <div className="w-12 h-12 sm:w-14 sm:h-14 relative flex-shrink-0 flex items-center justify-center bg-gradient-to-br from-[#F7941E]/15 to-[#FBB040]/25 rounded-2xl border border-[#F7941E]/40 shadow-sm">
                <svg viewBox="0 0 64 64" className="w-8 h-8 sm:w-9 sm:h-9 drop-shadow-sm">
                  {/* Wheat spike stem */}
                  <path d="M14 54 C24 44 32 32 46 10" fill="none" stroke="#F7941E" strokeWidth="3.5" strokeLinecap="round" />
                  {/* Grain kernels (سنبلة) */}
                  <path d="M46 10 C48 16 42 22 38 18 C38 12 44 8 46 10 Z" fill="#FBB040" />
                  <path d="M38 18 C40 24 34 30 30 26 C30 20 36 16 38 18 Z" fill="#F7941E" />
                  <path d="M30 26 C32 32 26 38 22 34 C22 28 28 24 30 26 Z" fill="#FBB040" />
                  <path d="M22 34 C24 40 18 46 14 42 C14 36 20 32 22 34 Z" fill="#F7941E" />
                  {/* Opposite grain kernels */}
                  <path d="M46 10 C40 12 36 18 40 22 C46 22 50 16 46 10 Z" fill="#F7941E" />
                  <path d="M38 18 C32 20 28 26 32 30 C38 30 42 24 38 18 Z" fill="#FBB040" />
                  <path d="M30 26 C24 28 20 34 24 38 C30 38 34 32 30 26 Z" fill="#F7941E" />
                  <path d="M22 34 C16 36 12 42 16 46 C22 46 26 40 22 34 Z" fill="#FBB040" />
                </svg>
              </div>

              {/* Official Government Platform Name in Arabic and English */}
              <div className="flex flex-col">
                <span className="text-[10px] sm:text-[11px] font-bold text-[#F7941E] tracking-wide">
                  جمهورية السودان • وزارة الإنتاج والموارد الاقتصادية
                </span>
                <span className="text-sm sm:text-base md:text-lg font-bold text-[#1A1A1A] dark:text-white leading-tight">
                  المنصة الرقمية لوزارة الإنتاج والموارد الاقتصادية
                </span>
                <span className="text-[9px] sm:text-[10px] text-zinc-500 dark:text-zinc-400 font-medium hidden md:block">
                  Digital platform of the Ministry of Production and Economic Resources
                </span>
              </div>
            </div>
          </div>

          {/* Center: Desktop Navigation Items */}
          <nav className="hidden md:flex items-center gap-1.5 bg-zinc-50 dark:bg-zinc-900/60 p-1 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-4 py-2 text-xs lg:text-sm font-bold transition-all duration-250 rounded-xl cursor-pointer ${
                    isActive
                      ? 'bg-[#F7941E] text-white shadow-sm'
                      : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                  }`}
                  id={`nav-${item.id}`}
                >
                  {item.labelAr}
                </button>
              );
            })}
          </nav>

          {/* Left side: Language Switcher, Dark/Light Mode, Mobile Menu Button */}
          <div className="flex items-center gap-2">
            
            {/* Non-functional English switch with explanation tooltip */}
            <div className="relative group">
              <button
                className="flex items-center gap-1.5 px-3 py-2 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs font-bold text-zinc-500 dark:text-zinc-400 opacity-60 cursor-not-allowed bg-zinc-50 dark:bg-zinc-900"
                title="المحتوى باللغة الإنجليزية غير جاهز حالياً"
                disabled
              >
                <Globe size={14} />
                <span>English</span>
              </button>
              <div className="absolute left-0 bottom-full mb-2 hidden group-hover:block w-48 bg-zinc-900 text-white text-[11px] p-2 rounded shadow-xl text-center z-50">
                المحتوى الإنجليزي غير جاهز حالياً وسيتم إطلاقه قريباً.
              </div>
            </div>

            {/* Dark / Light Mode switcher */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all cursor-pointer"
              aria-label="Toggle theme"
              id="theme-toggler"
            >
              {darkMode ? <Sun size={16} className="text-[#FBB040]" /> : <Moon size={16} />}
            </button>

            {/* Mobile Menu Icon */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all md:hidden cursor-pointer"
              id="mobile-menu-toggler"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Responsive Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 px-4 py-3 space-y-2 shadow-inner" id="mobile-nav-panel">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-right px-4 py-3 text-sm font-bold rounded-xl block ${
                  isActive
                    ? 'bg-[#F7941E] text-white shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
              >
                {item.labelAr}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
