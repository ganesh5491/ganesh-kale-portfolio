import React, { useState, useEffect } from 'react';
import {
  Home,
  User,
  FolderKanban,
  Briefcase,
  Layers,
  Mail,
  Menu,
  X,
  ArrowUpRight,
} from 'lucide-react';

/**
 * Responsive Navbar:
 * - Desktop (md+): Floating white pill island with active black pill
 * - Mobile (<md): Dark obsidian glassmorphic compact bar with gradient active
 *   section indicator and expandable 2-column icon-tile navigation drawer
 */
export default function Navbar({ onContactClick }) {
  const [activeSection, setActiveSection] = useState('Home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home', icon: Home },
    { name: 'About', href: '#about', id: 'about', icon: User },
    { name: 'Projects', href: '#projects', id: 'projects', icon: FolderKanban },
    { name: 'Services', href: '#services', id: 'services', icon: Briefcase },
    { name: 'Tech Stack', href: '#skills', id: 'skills', icon: Layers },
    { name: 'Contact', href: '#contact', id: 'contact', icon: Mail },
  ];

  // Scrollspy: update active pill when scrolling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const scrollPosition = window.scrollY + 160;

      for (let i = navLinks.length - 1; i >= 0; i--) {
        const link = navLinks[i];
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop - 90;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.name);
            break;
          }
        }
      }

      if (window.scrollY < 120) {
        setActiveSection('Home');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  // Bullet-proof navigation redirect with precise offset calculation
  const handleNavClick = (e, link) => {
    e.preventDefault();
    setActiveSection(link.name);
    setIsMobileMenuOpen(false);

    const target = document.getElementById(link.id);
    if (target) {
      const navOffset = 85;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: 'smooth'
      });

      if (window.history.pushState) {
        window.history.pushState(null, '', link.href);
      }
    } else if (link.id === 'contact' && onContactClick) {
      onContactClick();
    }
  };

  const activeLink = navLinks.find((link) => link.name === activeSection) || navLinks[0];
  const ActiveIcon = activeLink.icon;

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/45 backdrop-blur-xs md:hidden transition-opacity duration-200"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <header className="fixed top-3 sm:top-6 left-0 right-0 z-50 flex flex-col items-center px-3 sm:px-6 pointer-events-none transition-all duration-300">
        {/* Desktop Floating White Pill Island */}
        <nav
          aria-label="Primary navigation"
          className={`hidden md:inline-flex pointer-events-auto items-center gap-2 p-2 rounded-full bg-white/95 dark:bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-lg shadow-black/5 transition-all duration-300 ${
            isScrolled ? 'shadow-xl border-slate-300/80 scale-[0.98]' : ''
          }`}
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.name;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide whitespace-nowrap transition-all duration-300 ease-out cursor-pointer ${
                  isActive
                    ? 'bg-[#000000] text-white shadow-md shadow-[#000000]/30 font-bold scale-[1.02]'
                    : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100/70'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Mobile White Theme Glassmorphic Navbar */}
        <div className="w-full max-w-md md:hidden pointer-events-auto">
          <div
            className={`flex items-center justify-between gap-2 px-3 py-2 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-lg shadow-black/10 transition-all duration-300 ${
              isScrolled ? 'bg-white/98 border-slate-300/90 shadow-xl shadow-black/15' : ''
            }`}
          >
            {/* Brand Monogram + Active Section Pill */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, navLinks[0])}
              className="flex items-center gap-2.5 min-w-0 cursor-pointer"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-black text-xs font-extrabold tracking-tight text-white shadow-sm">
                GK
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 border border-slate-200/90 px-3 py-1 text-xs font-bold text-black truncate">
                <ActiveIcon size={13} className="text-black shrink-0" />
                <span className="truncate">{activeSection}</span>
              </span>
            </a>

            {/* Right Actions: Quick Hire CTA + Menu Toggle */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  if (onContactClick) {
                    onContactClick();
                  } else {
                    const el = document.getElementById('contact');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="inline-flex items-center gap-1 rounded-xl bg-black hover:bg-slate-800 px-3 py-1.5 text-xs font-bold text-white shadow-sm active:scale-95 transition-all cursor-pointer"
              >
                <span>Hire Me</span>
                <ArrowUpRight size={13} />
              </button>

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                aria-expanded={isMobileMenuOpen}
                aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-all duration-200 cursor-pointer ${
                  isMobileMenuOpen
                    ? 'bg-black text-white border-black shadow-md'
                    : 'bg-slate-100 text-black border-slate-200 hover:bg-slate-200/80'
                }`}
              >
                {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {/* Mobile Expandable Single-Column White Drawer */}
          {isMobileMenuOpen && (
            <nav
              aria-label="Mobile navigation"
              className="mt-2.5 rounded-3xl bg-white/98 backdrop-blur-2xl border border-slate-200/90 p-3 shadow-2xl shadow-black/15"
            >
              <div className="flex flex-col gap-1.5">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = activeSection === link.name;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-bold transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-black text-white shadow-md shadow-black/20'
                          : 'bg-slate-50/90 text-black border border-slate-200/70 hover:bg-slate-100'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                            isActive ? 'bg-white/15 text-white' : 'bg-white text-black border border-slate-200/80'
                          }`}
                        >
                          <Icon size={17} />
                        </span>
                        <span className="truncate">{link.name}</span>
                      </span>
                      <ArrowUpRight
                        size={17}
                        className={isActive ? 'text-white/80 shrink-0' : 'text-slate-400 shrink-0'}
                      />
                    </a>
                  );
                })}
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
