'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Heart } from 'lucide-react';

export default function Navigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: '/', label: 'Home' },
    { href: '/test', label: 'Test' },
    { href: '/articles', label: 'Learning Center' },
    { href: '/relationship-report', label: 'Pricing' }
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-warm-200/60 bg-cream/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-[4.5rem] items-center">
          {/* Logo - First on the left */}
          <Link href="/" className="group mr-3 flex items-center gap-2 text-warm-900 sm:mr-6 sm:gap-2.5 md:mr-8">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-peach-100 text-peach-500 transition-transform duration-300 group-hover:-rotate-3">
              <Heart className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="text-[15px] font-semibold tracking-tight sm:text-base">
              Attachment Styles
            </span>
          </Link>

          {/* Desktop Navigation - After logo */}
          <div className="hidden items-center gap-2 md:flex">
            {links.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? 'bg-white text-warm-900 shadow-sm ring-1 ring-warm-200/60'
                    : 'text-warm-500 hover:bg-white/70 hover:text-warm-900'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Keep the primary quiz action visible on mobile. */}
          <div className="flex-1 md:hidden" />
          <Link
            href="/test"
            className={`mr-1 rounded-full px-3 py-2 text-sm font-semibold transition-colors md:hidden ${
              pathname === '/test'
                ? 'bg-white text-warm-900 shadow-sm ring-1 ring-warm-200/60'
                : 'text-warm-700 hover:bg-white/70 hover:text-warm-900'
            }`}
          >
            Test
          </Link>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-xl p-2 text-warm-600 transition-colors hover:bg-white md:hidden"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div id="mobile-navigation" className="space-y-1 border-t border-warm-200/50 pb-4 pt-3 md:hidden">
            {links.filter(link => link.href !== '/test').map(link => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? 'bg-white text-warm-900 shadow-sm'
                    : 'text-warm-600 hover:bg-white/70 hover:text-warm-900'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
