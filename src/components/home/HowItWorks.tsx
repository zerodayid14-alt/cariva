'use client';

import { CheckCircle } from 'lucide-react';

const steps = [
  {
    number: 1,
    title: 'Cari Mobil Impian Anda',
    description: 'Jelajahi katalog lengkap mobil berkualitas dengan filter sesuai kebutuhan Anda',
    icon: '🔍',
  },
  {
    number: 2,
    title: 'Lakukan Inspeksi 175 Titik',
    description: 'Setiap mobil telah melewati pemeriksaan detail mendalam untuk kepastian kualitas',
    icon: '✅',
  },
  {
    number: 3,
    title: 'Proses Cepat & Transparan',
    description: 'Harga yang jelas, dokumen lengkap, dan proses yang mudah tanpa biaya tersembunyi',
    icon: '⚡',
  },
  {
    number: 4,
    title: 'Garansi & Dukungan 1 Tahun',
    description: 'Dapatkan garansi resmi dan dukungan purna jual terbaik untuk ketenangan pikiran Anda',
    icon: '🛡️',
  },
];

export default function HowItWorks() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Cara Kerja CARIVA
        </h2>
        <p className="text-lg text-gray-600">
          Proses mudah, transparan, dan terpercaya untuk membeli mobil impian Anda
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {steps.map((step) => (
          <div key={step.number} className="relative group">
            <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden h-full p-6 transform hover:-translate-y-1">
              <div className="absolute top-4 right-4 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                {step.number}
              </div>

              <div className="text-5xl mb-4">{step.icon}</div>

              <h3 className="text-xl font-semibold text-gray-900 mb-3 pr-16">
                {step.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {step.description}
              </p>

              <div className="mt-4 flex items-center gap-2 text-green-600">
                <CheckCircle size={18} />
                <span className="text-sm font-medium">Terjamin</span>
              </div>
            </div>

            {step.number < steps.length && (
              <div className="hidden lg:block absolute -right-6 top-1/2 w-12 h-0.5 bg-gradient-to-r from-blue-600 to-transparent" />
            )}
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <p className="text-gray-600 mb-4">
          Siap memulai perjalanan Anda bersama CARIVA?
        </p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors">
          Mulai Cari Sekarang
        </button>
      </div>
    </section>
  );
}
