import Link from 'next/link';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

/**
 * Footer Component
 * 4-column footer with about, links, contact info, and hours
 * Fully responsive with mobile-first design
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { label: 'Tentang Kami', href: '/about' },
      { label: 'Blog', href: '#' },
      { label: 'Karir', href: '#' },
      { label: 'Berita', href: '#' },
      { label: 'Legal', href: '/legal' },
    ],
    services: [
      { label: 'Beli Mobil', href: '/cars' },
      { label: 'Jual Mobil', href: '/sell-car' },
      { label: 'Pembiayaan', href: '/financing' },
      { label: 'Bandingkan', href: '/compare' },
    ],
    support: [
      { label: 'Kontak', href: '/contact' },
      { label: 'FAQ', href: '#' },
      { label: 'Kebijakan Privasi', href: '#' },
      { label: 'Syarat & Ketentuan', href: '#' },
    ],
  };

  const contactInfo = [
    {
      icon: Phone,
      label: 'Telepon',
      value: '+62 812 3456 7890',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'info@cariva.com',
    },
    {
      icon: MapPin,
      label: 'Alamat',
      value: 'Jl. Merdeka No. 123, Jakarta',
    },
  ];

  const businessHours = [
    { day: 'Senin - Jumat', time: '08:00 - 18:00' },
    { day: 'Sabtu', time: '09:00 - 17:00' },
    { day: 'Minggu', time: 'Tutup' },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* About Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">CA</span>
              </div>
              <span className="font-bold text-xl text-white">CARIVA</span>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Platform terpercaya untuk jual beli mobil dengan inspeksi menyeluruh, harga transparan, dan proses cepat.
            </p>
            <div className="flex gap-4">
              <a href="https://facebook.com" className="text-gray-400 hover:text-blue-500 transition-colors" aria-label="Facebook">
                <span className="text-xl">f</span>
              </a>
              <a href="https://instagram.com" className="text-gray-400 hover:text-blue-500 transition-colors" aria-label="Instagram">
                <span className="text-xl">📷</span>
              </a>
              <a href="https://twitter.com" className="text-gray-400 hover:text-blue-500 transition-colors" aria-label="Twitter">
                <span className="text-xl">𝕏</span>
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Perusahaan</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-blue-500 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Layanan</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-blue-500 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Dukungan</h3>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-blue-500 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-1">
            <h3 className="font-semibold text-white mb-4">Hubungi Kami</h3>
            <div className="space-y-3 mb-6">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <div key={info.label} className="flex items-start gap-2">
                    <Icon size={16} className="text-blue-500 mt-1 flex-shrink-0" />
                    <div className="text-sm">
                      <p className="text-gray-400">{info.label}</p>
                      <p className="text-white">{info.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
              <Clock size={16} className="text-blue-500" /> Jam Operasional
            </h4>
            <ul className="space-y-1 text-sm">
              {businessHours.map((hour) => (
                <li key={hour.day} className="flex justify-between">
                  <span className="text-gray-400">{hour.day}</span>
                  <span className="text-white font-medium">{hour.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
            <p> {currentYear} CARIVA. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="https://wa.me/6282174996877" className="hover:text-blue-500 transition-colors">
                <span className="text-xl">💬</span>
              </a>
              <a href="mailto:zerodayid14@gmail.com" className="hover:text-blue-500 transition-colors">
                <span className="text-xl">✉️</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
