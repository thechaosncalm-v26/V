import React, { useState } from 'react';
import type { View } from '../App';

interface HeaderProps {
  activeView: View;
  onNavigate: (view: View) => void;
}

const Header: React.FC<HeaderProps> = ({ activeView, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks: { name: string; view: View }[] = [
    { name: 'Home', view: 'home' },
    { name: 'Search', view: 'search' },
    { name: 'Your Library', view: 'library' },
  ];

  const handleNavigate = (view: View) => {
    onNavigate(view);
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-200/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <button onClick={() => handleNavigate('home')} className="text-2xl font-bold text-brand-light flex items-center">
              <svg className="w-8 h-8 mr-2 text-brand-primary" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35zM7.5 5C5.52 5 4 6.52 4 8.5c0 2.72 2.67 5.21 7 8.79l1 0.92 1-0.92c4.33-3.58 7-6.07 7-8.79C20 6.52 18.48 5 16.5 5c-1.45 0-2.8.76-3.61 2.05L12 8.5l-0.89-1.45C10.3 5.76 8.95 5 7.5 5z"/>
                <path d="M15 8a1 1 0 00-1-1h-.5a2.5 2.5 0 00-2.5 2.5V12a1 1 0 001 1h1a1 1 0 001-1V9.5A.5.5 0 0115.5 9H16a1 1 0 001-1z"/>
              </svg>
              Dil-e-Nadaan
            </button>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  type="button"
                  onClick={() => handleNavigate(link.view)}
                  className={`px-3 py-2 rounded-md text-sm font-bold transition-colors ${
                    activeView === link.view ? 'text-brand-light' : 'text-brand-accent hover:text-brand-light'
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>
           <div className="hidden md:block space-x-4">
             <a href="#" className="text-brand-accent hover:text-brand-light font-bold transition-colors">
                Log In
            </a>
             <a href="#" className="bg-brand-primary hover:bg-brand-secondary text-white font-bold py-3 px-6 rounded-full transition-transform duration-300 ease-in-out hover:scale-105">
                Sign Up
            </a>
           </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              type="button"
              className="bg-gray-100 inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-brand-light hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 focus:ring-brand-primary"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {!isMenuOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <button
                key={link.name}
                type="button"
                onClick={() => handleNavigate(link.view)}
                className={`w-full text-left block px-3 py-2 rounded-md text-base font-medium ${
                  activeView === link.view ? 'bg-gray-100 text-brand-light' : 'text-brand-accent hover:bg-gray-100 hover:text-brand-light'
                }`}
              >
                {link.name}
              </button>
            ))}
             <a href="#" className="bg-brand-primary hover:bg-brand-secondary text-white font-bold py-2 px-4 rounded-full transition-transform duration-300 ease-in-out hover:scale-105 block text-center mt-2">
                Sign Up
            </a>
             <a href="#" className="text-brand-accent hover:text-brand-light block text-center mt-2 font-bold">
                Log In
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;