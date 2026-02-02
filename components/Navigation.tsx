'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="border-b bg-white sticky top-0 z-50" style={{ borderColor: 'var(--sage-green)' }}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo/Brand */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold" style={{ 
              fontFamily: 'Cormorant Garamond, serif',
              color: 'var(--sage-green)' 
            }}>
              REVIVE
            </span>
            <span className="text-xl" style={{ 
              fontFamily: 'Cormorant Garamond, serif',
              color: 'var(--dusty-rose)' 
            }}>
              Massage
            </span>
          </Link>
          
          {/* Hamburger button - mobile only */}
          <button
            className="md:hidden flex flex-col gap-1.5 w-8 h-8 justify-center"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block h-0.5 w-full bg-current transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block h-0.5 w-full bg-current transition-all ${isOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block h-0.5 w-full bg-current transition-all ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
          
          {/* Navigation links - desktop */}
          <ul className="hidden md:flex gap-6">
            <li>
              <Link href="/" className="hover:underline" style={{ color: 'var(--charcoal)' }}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:underline" style={{ color: 'var(--charcoal)' }}>
                About
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:underline" style={{ color: 'var(--charcoal)' }}>
                Services
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:underline" style={{ color: 'var(--charcoal)' }}>
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/reviews" className="hover:underline" style={{ color: 'var(--charcoal)' }}>
                Reviews
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:underline" style={{ color: 'var(--charcoal)' }}>
                Contact
              </Link>
            </li>
          </ul>
        </div>
        
        {/* Mobile menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 mt-4' : 'max-h-0'}`}>
          <ul className="flex flex-col gap-4 pb-4">
            <li>
              <Link href="/" className="block hover:underline" onClick={() => setIsOpen(false)}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="block hover:underline" onClick={() => setIsOpen(false)}>
                About
              </Link>
            </li>
            <li>
              <Link href="/services" className="block hover:underline" onClick={() => setIsOpen(false)}>
                Services
              </Link>
            </li>
            <li>
              <Link href="/faq" className="block hover:underline" onClick={() => setIsOpen(false)}>
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/reviews" className="block hover:underline" onClick={() => setIsOpen(false)}>
                Reviews
              </Link>
            </li>
            <li>
              <Link href="/contact" className="block hover:underline" onClick={() => setIsOpen(false)}>
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}