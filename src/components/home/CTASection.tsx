'use client';

import Link from 'next/link';
import { ArrowRight, TrendingUp } from 'lucide-react';

const checklist = [
  'Penilaian gratis dalam 24 jam',
  'Proses pencairan dana yang cepat',
  'Bantuan lengkap untuk dokumen dan proses',
];

const stats = [
  { label: 'Mobil Terjual Bulan Ini', value: '500+' },
  { label: 'Total Transaksi Tahun Ini', value: 'Rp 2.5M' },
  { label: 'Proses Penawaran', value: '24 Jam' },
];

export default function CTASection() {
  return (
    <section className="relative w-full bg-gradient-to-br from-blue-600 via-blue-500 to-blue-400 py-16 md:py-24 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1200 400" preserveAspectRatio="none">
          <defs>
            <pattern id="cta-diagonal" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="60" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="1200" height="400" fill="url(#cta-diagonal)" />
        </svg>
      </div>

      <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
          <TrendingUp size={18} className="text-white" />
          <span className="text-white font-semibold text-sm">Dapatkan Harga Terbaik</span>
        </div>

        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
          Ingin Menjual Mobil Anda?
        </h2>

        <p className="text-xl text-blue-100 max-w-2xl mx-auto">
          Nanggroe Mobil memberikan harga yang adil dan kompetitif untuk mobil Anda. Proses cepat dan mudah tanpa ribet.
        </p>

        <ul className="text-blue-100 max-w-2xl mx-auto space-y-2 text-lg">
          {checklist.map((label) => (
            <li key={label} className="flex items-center justify-center gap-3">
              <span className="text-2xl">✓</span>
              {label}
            </li>
          ))}
        </ul>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/sell-car"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition shadow-lg"
          >
            <span>Jual Mobil Sekarang</span>
            <ArrowRight size={20} />
          </Link>
          <a
            href="https://wa.me/6282174996877"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-lg transition shadow-lg"
          >
            <span>Chat WhatsApp</span>
            <ArrowRight size={20} />
          </a>
        </div>

        <div className="pt-8 border-t border-white/20 text-blue-100 text-sm">
          <p className="mb-4">Dipercaya oleh lebih dari 15.000 penjual mobil</p>
          <div className="flex justify-center gap-6 flex-wrap text-white">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center space-y-1">
                <p className="text-3xl font-bold">{stat.value}</p>
                <p className="text-blue-100 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
