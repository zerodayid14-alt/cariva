// Home Page - Full Features Restored

import HeroSection from '@/components/home/HeroSection';
import FeaturedCars from '@/components/home/FeaturedCars';
import BrandGrid from '@/components/home/BrandGrid';
import HowItWorks from '@/components/home/HowItWorks';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import Testimonials from '@/components/home/Testimonials';
import CTASection from '@/components/home/CTASection';

export const metadata = {
  title: 'CARIVA - Belanja Mobil Berkualitas dengan Garansi & Inspeksi',
  description: 'Drive Your Dream, Trust CARIVA. Belanja mobil bekas dan baru dengan inspeksi 175 titik, garansi 1 tahun, harga transparan, dan proses cepat 3 hari.',
  keywords: 'jual beli mobil, mobil bekas berkualitas, mobil baru, marketplace mobil, garansi mobil, inspeksi mobil',
};

export default function HomePage() {
  return (
    <main className="bg-white">
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Cars */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Mobil Pilihan Minggu Ini
            </h2>
            <p className="text-gray-600 text-lg">
              Temukan mobil impian Anda dari koleksi pilihan kami
            </p>
          </div>
          <FeaturedCars />
        </div>
      </section>

      {/* Brand Grid */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Brand Tersedia
            </h2>
            <p className="text-gray-600 text-lg">
              Pilihan lengkap dari brand ternama
            </p>
          </div>
          <BrandGrid />
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Cara Kerja CARIVA
            </h2>
            <p className="text-gray-600 text-lg">
              Proses mudah dan transparan untuk mendapatkan mobil impian Anda
            </p>
          </div>
          <HowItWorks />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Mengapa Memilih CARIVA?
            </h2>
            <p className="text-gray-600 text-lg">
              Keunggulan yang membuat kami berbeda dari marketplace lainnya
            </p>
          </div>
          <WhyChooseUs />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Kepuasan Pelanggan Kami
            </h2>
            <p className="text-gray-600 text-lg">
              Ribuan pelanggan puas telah mempercayai CARIVA
            </p>
          </div>
          <Testimonials />
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </main>
  );
}
