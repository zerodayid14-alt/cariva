import { Metadata } from 'next';
import AdvancedSearch from '@/components/search/AdvancedSearch';
import Breadcrumb from '@/components/layout/Breadcrumb';

export const metadata: Metadata = {
  title: 'Pencarian Advanced - CARIVA | Temukan Mobil Impian Anda',
  description: 'Cari mobil dengan filter lengkap - merek, model, harga, tahun, kondisi, lokasi. Temukan mobil bekas berkualitas dengan inspeksi menyeluruh.',
  keywords: 'pencarian mobil, cari mobil bekas, filter mobil, advanced search car marketplace',
  openGraph: {
    title: 'Pencarian Advanced - CARIVA',
    description: 'Temukan mobil impian Anda dengan filter pencarian lengkap dan hasil yang akurat.',
    type: 'website',
  },
};

export default function SearchPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={[
          { label: 'Beranda', href: '/' },
          { label: 'Pencarian Advanced' }
        ]} />
        
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Pencarian Advanced</h1>
          <p className="text-lg text-gray-600">
            Temukan mobil impian Anda dengan filter pencarian yang lengkap dan akurat.
          </p>
        </div>

        <AdvancedSearch />
      </div>
    </div>
  );
}
