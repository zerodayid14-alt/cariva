// Financing Calculator Page

'use client';

import { useState } from 'react';
import { formatPrice } from '@/lib/utils';

const CREDIT_TENOR_OPTIONS = [
  { value: 12, label: '12 Bulan (1 Tahun)' },
  { value: 24, label: '24 Bulan (2 Tahun)' },
  { value: 36, label: '36 Bulan (3 Tahun)' },
  { value: 48, label: '48 Bulan (4 Tahun)' },
  { value: 60, label: '60 Bulan (5 Tahun)' },
];

export default function FinancingPage() {
  const [price, setPrice] = useState(100000000);
  const [dp, setDp] = useState(20000000);
  const [tenor, setTenor] = useState(36);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const dpPercentage = Math.round((dp / price) * 100);

  const calculate = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/calculate-credit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ price, dp, tenor }),
      });
      const data = await response.json();
      if (data.success) {
        setResult(data.data);
      }
    } catch (error) {
      console.error('Calculate error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900">Simulasi Kredit Mobil</h1>
          <p className="text-gray-600 mt-4 text-lg">Hitung cicilan bulanan impian Anda dengan mudah</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Calculator */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Simulasi Kredit</h2>

            {/* Price Input */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Harga Mobil: {formatPrice(price)}
              </label>
              <input
                type="range"
                min="10000000"
                max="500000000"
                step="5000000"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex gap-2 mt-4">
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
            </div>

            {/* DP Input */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Down Payment ({dpPercentage}%): {formatPrice(dp)}
              </label>
              <input
                type="range"
                min="0"
                max={price}
                step="5000000"
                value={dp}
                onChange={(e) => setDp(Number(e.target.value))}
                className="w-full h-2 bg-blue-500 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex gap-2 mt-4">
                <input
                  type="number"
                  value={dp}
                  onChange={(e) => setDp(Number(e.target.value))}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
            </div>

            {/* Tenor Select */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-900 mb-2">Tenor (bulan)</label>
              <div className="grid grid-cols-3 gap-3">
                {CREDIT_TENOR_OPTIONS.map((t) => (
                  <button
                    key={t.value}
                    onClick={() => setTenor(t.value)}
                    className={`px-4 py-3 rounded-lg font-semibold transition ${
                      tenor === t.value
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={calculate}
              disabled={loading}
              className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition"
            >
              {loading ? 'Menghitung...' : 'Hitung Simulasi'}
            </button>
          </div>

          {/* Results */}
          <div className="space-y-6">
            {result ? (
              <>
                <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-lg p-8">
                  <p className="text-blue-100 mb-2">Cicilan Bulanan</p>
                  <p className="text-4xl font-bold">{formatPrice(result.monthlyPayment)}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg shadow p-6">
                    <p className="text-gray-600 text-sm">Jumlah Pinjaman</p>
                    <p className="text-2xl font-bold text-gray-900 mt-2">
                      {formatPrice(result.principalAmount)}
                    </p>
                  </div>
                  <div className="bg-white rounded-lg shadow p-6">
                    <p className="text-gray-600 text-sm">Total Bunga</p>
                    <p className="text-2xl font-bold text-red-600 mt-2">
                      {formatPrice(result.totalInterest)}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6">
                  <p className="text-gray-600 text-sm">Total Pembayaran</p>
                  <p className="text-3xl font-bold text-green-600 mt-2">
                    {formatPrice(result.totalPayment)}
                  </p>
                </div>

                <a
                  href={`https://wa.me/6281234567890?text=Halo%20CARIVA%2C%20saya%20ingin%20apply%20kredit%20dengan%20DP%20${dp}%20dan%20tenor%20${tenor}%20bulan`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 text-center transition"
                >
                  Hubungi WhatsApp untuk Apply
                </a>
              </>
            ) : (
              <div className="bg-white rounded-lg shadow-lg p-8 text-center">
                <p className="text-gray-500">Masukkan data di samping untuk melihat hasil simulasi</p>
              </div>
            )}

            {/* Info */}
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Informasi Penting</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ Bunga flat 8% per tahun</li>
                <li>✓ Tenor 12-60 bulan</li>
                <li>✓ Persetujuan instan</li>
                <li>✓ Proses cepat dan mudah</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
