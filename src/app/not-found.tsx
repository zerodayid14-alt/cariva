import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';

export const metadata = {
  title: '404 - Halaman Tidak Ditemukan',
  description: 'Halaman yang Anda cari tidak ditemukan',
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="text-6xl font-bold text-blue-600 mb-4">404</div>
        <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertTriangle size={32} className="text-yellow-600" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">
          Halaman Tidak Ditemukan
        </h1>
        <p className="text-slate-600 mb-6">
          Maaf, halaman yang Anda cari tidak ada atau telah dihapus.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          Kembali ke Home
        </Link>
      </div>
    </div>
  );
}
