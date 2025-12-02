'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Practice Areas', path: '/practice-areas' },
    { name: 'Our Team', path: '/team' },
    { name: 'Publications', path: '/publications' },
    { name: 'Contact', path: '/contact' }
  ];
  
  return (
    <>
      <div className="bg-slate-800 text-white text-xs py-2 px-4 md:px-16">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="flex gap-4">
            <span>📞 +977-1-4XXXXXX</span>
            <span className="hidden md:inline">✉️ info@atyalaw.com.np</span>
          </div>
          <div className="flex gap-2">
            <a href="#" className="hover:text-blue-400">f</a>
            <a href="#" className="hover:text-blue-400">t</a>
            <a href="#" className="hover:text-blue-400">in</a>
          </div>
        </div>
      </div>
      
      <nav className={`bg-white border-b sticky top-0 z-50 ${scrolled ? 'shadow-md' : ''}`}>
        <div className="px-4 md:px-16 py-4 flex justify-between items-center max-w-7xl mx-auto">
          <Link href="/" className="text-2xl font-bold text-slate-800">
            ATYA <span className="text-blue-600">LAW</span>
          </Link>
          
          <ul className="hidden lg:flex items-center gap-1">
            {navItems.map(item => (
              <li key={item.name}>
                <Link 
                  href={item.path}
                  className="px-4 py-2 text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded text-sm font-medium"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
          
          <button 
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
        
        {mobileMenuOpen && (
          <div className="lg:hidden border-t bg-white">
            <ul className="flex flex-col">
              {navItems.map(item => (
                <li key={item.name}>
                  <Link 
                    href={item.path}
                    className="block px-4 py-3 text-slate-700 hover:bg-blue-50 hover:text-blue-600 border-b"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </>
  );
}