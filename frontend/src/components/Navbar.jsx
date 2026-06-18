import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Link, useLocation } from 'react-router-dom';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Services', path: '/services' },
    { name: 'Careers', path: '/careers' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 sm:px-6 lg:px-8 flex justify-center pointer-events-none">
      <nav
        className={`w-full max-w-7xl border border-[#004e60] transition-all duration-300 pointer-events-auto ${
          isMobileMenuOpen ? 'rounded-[2rem]' : 'rounded-full'
        } ${
          isScrolled || isMobileMenuOpen
            ? 'bg-white/95 backdrop-blur-md shadow-md shadow-teal-900/5'
            : 'bg-white/80 backdrop-blur-sm shadow-sm'
        }`}
      >
        <div className="px-6 sm:px-8">
          <div className="flex items-center justify-between h-14 lg:h-16">
            {/* Logo */}
            <Link
              to="/"
              state={location.pathname !== '/' ? { showSplash: true } : undefined}
              className="flex items-center gap-2 sm:gap-3 group min-w-0"
            >
              <img
                src="/favicon.png"
                alt="PRASADIKA AI Logo"
                className="h-9 w-9 sm:h-11 sm:w-11 rounded-full shadow-sm transition-transform duration-300 group-hover:scale-105 shrink-0"
              />
              <span className="text-base sm:text-lg lg:text-xl font-medium tracking-tight text-slate-800 group-hover:text-[#004e60] transition-colors duration-300">
                PRASADIKA AI
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1 bg-slate-100/50 p-1.5 rounded-full border-[0.5px] border-[#004e60]/20 backdrop-blur-sm">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    state={item.path === '/' && location.pathname !== '/' ? { showSplash: true } : undefined}
                    className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-200 relative border border-transparent ${
                      isActive
                        ? 'bg-[#004e60] text-white shadow-md'
                        : 'text-slate-600 hover:text-black hover:bg-[#004e60]/10 hover:border-[#004e60]/25'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>

            {/* CTA Button — Desktop */}
            <div className="hidden lg:block">
              <Link to="/contact">
                <Button className="bg-[#004e60] hover:bg-[#003b49] text-white font-medium px-5 py-2.5 rounded-full shadow-md shadow-teal-700/10 hover:shadow-teal-700/20 transition-all duration-300 hover:scale-105 active:scale-95">
                  Book Consultation
                </Button>
              </Link>
            </div>

            {/* Hamburger Button — Mobile */}
            <button
              aria-label="Toggle menu"
              className="lg:hidden p-2 rounded-full text-slate-700 bg-slate-100/80 border border-slate-200/50 hover:text-[#004e60] hover:bg-teal-50/50 transition-all duration-200 flex-shrink-0"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="bg-white/95 backdrop-blur-md border-t-[0.5px] border-[#004e60]/20 px-6 py-6 flex flex-col space-y-2 shadow-inner rounded-b-[2rem]">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  state={item.path === '/' && location.pathname !== '/' ? { showSplash: true } : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-2.5 text-base font-medium rounded-xl transition-all duration-200 border border-transparent ${
                    isActive
                      ? 'text-white bg-[#004e60] shadow-sm'
                      : 'text-slate-600 hover:text-black hover:bg-[#004e60]/10 hover:border-[#004e60]/25'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}

            {/* CTA — Mobile */}
            <div className="pt-4">
              <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                <Button className="w-full bg-[#004e60] hover:bg-[#003b49] text-white font-medium py-3 rounded-xl transition-all duration-300 shadow-md shadow-teal-700/10">
                  Book Consultation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
