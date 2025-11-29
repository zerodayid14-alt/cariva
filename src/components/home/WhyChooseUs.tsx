'use client';

import { Shield, Search, DollarSign, Zap } from 'lucide-react';

interface USPCard {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
}

/**
 * Why Choose Us Component
 * 4 USP (Unique Selling Proposition) cards highlighting key benefits
 * Mobile-responsive grid layout with hover effects
 */
export default function WhyChooseUs() {
  const uspCards: USPCard[] = [
    {
      icon: <Shield size={32} />, 
      title: 'Garansi 1 Tahun',
      description: 'Perlindungan penuh untuk setiap pembelian dengan garansi komprehensif dan klaim yang mudah',
      color: 'from-green-500 to-emerald-600',
    },
    {
      icon: <Search size={32} />, 
      title: 'Inspeksi 175 Titik',
      description: 'Pemeriksaan menyeluruh untuk memastikan kualitas setiap mobil sebelum sampai ke tangan Anda',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: <DollarSign size={32} />, 
      title: 'Harga Transparan',
      description: 'Tidak ada biaya tersembunyi. Harga yang Anda lihat adalah harga final dengan kejelasan penuh',
      color: 'from-yellow-500 to-orange-600',
    },
    {
      icon: <Zap size={32} />, 
      title: 'Premium Care',
      description: 'Layanan premium dengan fasilitas lengkap, termasuk mobil pengganti dan perawatan berkala gratis',
      color: 'from-purple-500 to-pink-600',
    },
  ];

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Mengapa Memilih CARIVA?
          </h2>
          <p className="text-lg text-gray-600">
            Komitmen kami adalah memberikan pengalaman terbaik dalam membeli mobil
          </p>
        </div>

        {/* USP Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {uspCards.map((card, index) => (
            <div
              key={`usp-${index}`}
              className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2"
            >
              {/* Colored Header */}
              <div
                className={`bg-gradient-to-br ${card.color} h-24 flex items-center justify-center text-white transform group-hover:scale-110 transition-transform duration-300`}
              >
                {card.icon}
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {card.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {card.description}
                </p>

                {/* Hover CTA */}
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a href="#cars" className="text-blue-600 hover:text-blue-700 font-semibold text-sm">
                    Pelajari Lebih Lanjut →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl p-8 md:p-12 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">98%</div>
              <p className="text-blue-100">Kepuasan Pelanggan</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">15K+</div>
              <p className="text-blue-100">Pelanggan Puas</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">2.5K+</div>
              <p className="text-blue-100">Mobil Terverifikasi</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">12</div>
              <p className="text-blue-100">Tahun Pengalaman</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
