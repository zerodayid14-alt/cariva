'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, MessageCircle, LogIn } from 'lucide-react';

/**
 * Header Component
 * Sticky header with logo, navigation, WhatsApp button, admin login, and mobile menu
 * Fully responsive with mobile-first design
 */
export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigationLinks = [
    { href: '/', label: 'Beranda' },
    { href: '/cars', label: 'Mobil' },
    { href: '/financing', label: 'Pembiayaan' },
    { href: '/compare', label: 'Bandingkan' },
    { href: '/sell-car', label: 'Jual Mobil' },
    { href: '/about', label: 'Tentang' },
    { href: '/contact', label: 'Kontak' },
    { href: '/legal', label: 'Legal' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">CA</span>
            </div>
            <span className="hidden sm:inline-block font-bold text-xl text-gray-900">
              CARIVA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-500 hover:bg-gray-50 rounded-md transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* WhatsApp Button */}
            <a
              href="https://wa.me/+1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors font-medium"
            >
              <MessageCircle size={18} />
              <span>WhatsApp</span>
            </a>

            {/* Admin Login */}
            <Link
              href="/admin/login"
              className="hidden sm:flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-blue-500 border border-gray-300 rounded-lg hover:border-blue-500 transition-colors"
            >
              <LogIn size={18} />
              <span>Admin</span>
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X size={24} className="text-gray-900" />
              ) : (
                <Menu size={24} className="text-gray-900" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-2 text-gray-700 hover:text-blue-500 hover:bg-gray-50 rounded-md transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile WhatsApp and Admin buttons */}
            <div className="border-t border-gray-200 pt-4 mt-4 space-y-2">
              <a
                href="https://wa.me/+1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors font-medium"
              >
                <MessageCircle size={18} />
                <span>WhatsApp</span>
              </a>
              <Link
                href="/admin/login"
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-blue-500 border border-gray-300 rounded-lg hover:border-blue-500 transition-colors"
              >
                <LogIn size={18} />
                <span>Admin Login</span>
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
