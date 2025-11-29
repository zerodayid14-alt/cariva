'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Home,
  GitCompare,
  Calculator,
  DollarSign,
  Mail,
  Check,
  Copy,
} from 'lucide-react';
import { BUSINESS_NAME, BUSINESS_TAGLINE, BUSINESS_PHONE, BUSINESS_EMAIL, BUSINESS_ADDRESS } from '@/lib/constants';

const pages = [
  {
    id: 'home',
    icon: Home,
    title: 'Home Page',
    hero: {
      headline: 'Temukan Mobil Impian Anda dengan Jaminan Kualitas',
      subheadline:
        'Nanggroe Mobil menghadirkan inspeksi 175 titik, garansi 1 tahun, dan proses cepat 3 hari untuk setiap transaksi.',
      cta_primary: 'Cari Mobil Sekarang',
      cta_secondary: 'Jual Mobil Anda',
      trust_stats: ['5.000+ Mobil Terjual', '98% Kepuasan Customer', 'Garansi 1 Tahun', 'Proses 3 Hari'],
    },
    usps: [
      {
        title: 'Inspeksi 175 Titik',
        description: 'Setiap mobil melewati pemeriksaan menyeluruh oleh teknisi bersertifikat untuk memastikan kualitas terbaik.',
      },
      {
        title: 'Garansi 1 Tahun',
        description: 'Jaminan mesin dan transmisi hingga 1 tahun untuk ketenangan pikiran Anda.',
      },
      {
        title: 'Harga Transparan',
        description: 'Tidak ada biaya tersembunyi. Harga yang Anda lihat adalah harga yang Anda bayar.',
      },
      {
        title: 'Proses Cepat',
        description: 'Dari pemilihan hingga serah terima, proses hanya 3 hari kerja.',
      },
    ],
    howItWorks: [
      { step: '1', title: 'Pilih Mobil', description: 'Telusuri ribuan mobil berkualitas dengan filter yang mudah digunakan' },
      { step: '2', title: 'Test Drive', description: 'Rasakan langsung kondisi mobil dengan jadwal yang fleksibel' },
      { step: '3', title: 'Proses Cepat', description: 'Urus dokumen dan pembiayaan dengan bantuan tim profesional kami' },
      { step: '4', title: 'Ambil Mobil', description: 'Mobil impian Anda siap dibawa pulang dalam 3 hari' },
    ],
  },
  {
    id: 'compare',
    icon: GitCompare,
    title: 'Compare Page',
    hero: {
      headline: 'Bandingkan Mobil dengan Mudah',
      subheadline:
        'Pilih hingga 3 mobil dan bandingkan spesifikasi, harga, dan fitur secara detail. Buat keputusan yang tepat untuk investasi Anda.',
      cta_primary: 'Pilih Mobil',
      cta_secondary: 'Lihat Semua Mobil',
    },
    usps: [
      {
        title: 'Perbandingan Detail',
        description: 'Bandingkan spesifikasi teknis, fitur, harga, dan biaya operasional hingga detail terkecil.',
      },
      {
        title: 'Side-by-Side View',
        description: 'Tampilan berdampingan memudahkan Anda melihat perbedaan setiap mobil secara jelas.',
      },
      {
        title: 'Simulasi Cicilan',
        description: 'Lihat perbandingan estimasi cicilan untuk setiap mobil pilihan Anda.',
      },
      {
        title: 'Simpan & Bagikan',
        description: 'Simpan perbandingan Anda atau bagikan dengan keluarga untuk diskusi lebih lanjut.',
      },
    ],
    features: [
      'Bandingkan harga dan cicilan bulanan',
      'Lihat spesifikasi mesin dan performa',
      'Cek fitur safety dan kenyamanan',
      'Bandingkan biaya perawatan estimasi',
      'Evaluasi konsumsi bahan bakar',
      'Pilihan hingga 3 mobil sekaligus',
    ],
  },
  {
    id: 'financing',
    icon: Calculator,
    title: 'Financing Page',
    hero: {
      headline: 'Wujudkan Mobil Impian dengan Cicilan Terjangkau',
      subheadline:
        'Simulasi kredit yang akurat dan transparan. Pilih DP dan tenor sesuai kemampuan Anda. Proses approval cepat dengan 6+ bank partner terpercaya.',
      cta_primary: 'Hitung Cicilan',
      cta_secondary: 'Konsultasi Gratis',
    },
    usps: [
      { title: 'DP Fleksibel Mulai 10%', description: 'Kami menawarkan uang muka yang fleksibel sesuai kemampuan finansial Anda.' },
      { title: 'Bunga Kompetitif', description: 'Dapatkan suku bunga mulai dari 8% flat per tahun dari bank partner terpercaya.' },
      { title: 'Tenor Hingga 5 Tahun', description: 'Pilih jangka waktu cicilan 1-5 tahun yang sesuai dengan rencana keuangan Anda.' },
      { title: 'Approval Cepat 24 Jam', description: 'Proses pengajuan kredit yang cepat dengan keputusan dalam 1 hari kerja.' },
    ],
    benefits: [
      'Simulasi cicilan real-time dan akurat',
      'Kalkulator lengkap dengan total bunga',
      '6+ bank partner untuk pilihan terbaik',
      'Bantuan lengkap proses pengajuan',
      'Syarat mudah & dokumen minimal',
      'Tim finansial berpengalaman 10+ tahun',
    ],
    requirements: {
      title: 'Syarat Mudah',
      items: ['KTP & Kartu Keluarga', 'Slip gaji 3 bulan terakhir', 'Rekening koran 3 bulan', 'NPWP (jika ada)', 'PBB rumah (opsional)'],
    },
  },
  {
    id: 'sell',
    icon: DollarSign,
    title: 'Sell Car Page',
    hero: {
      headline: 'Jual Mobil Anda dengan Harga Terbaik',
      subheadline:
        'Dapatkan penawaran harga tertinggi dalam 24 jam. Proses mudah, pembayaran aman, dan tanpa biaya tersembunyi. Kami beli mobil Anda dalam kondisi apa pun.',
      cta_primary: 'Jual Sekarang',
      cta_secondary: 'Estimasi Harga',
    },
    usps: [
      { title: 'Penawaran dalam 24 Jam', description: 'Isi form singkat dan dapatkan penawaran harga terbaik dari tim kami.' },
      { title: 'Harga Tertinggi Dijamin', description: 'Kami memberikan harga pasar terbaik berdasarkan kondisi riil mobil Anda.' },
      { title: 'Proses Tanpa Ribet', description: 'Kami urus semua dokumen dan administrasi. Anda hanya perlu tanda tangan.' },
      { title: 'Pembayaran Aman & Cepat', description: 'Transfer langsung ke rekening Anda setelah deal tanpa potongan apa pun.' },
    ],
    process: [
      { step: '1', title: 'Isi Form Online', description: 'Berikan informasi mobil dan upload foto dalam 5 menit' },
      { step: '2', title: 'Dapatkan Penawaran', description: 'Tim kami akan menghubungi dengan penawaran harga terbaik' },
      { step: '3', title: 'Inspeksi Gratis', description: 'Teknisi kami akan cek kondisi mobil di lokasi Anda' },
      { step: '4', title: 'Terima Pembayaran', description: 'Deal selesai, uang langsung transfer ke rekening Anda' },
    ],
    acceptedConditions: ['Mobil kondisi prima', 'Mobil bekas pakai harian', 'Mobil butuh perbaikan ringan', 'Mobil over kredit', 'Mobil tukar tambah'],
  },
  {
    id: 'contact',
    icon: Mail,
    title: 'Contact Page',
    hero: {
      headline: 'Hubungi Kami, Siap Membantu Anda',
      subheadline:
        'Tim customer service Nanggroe Mobil siap melayani Anda 7 hari seminggu. Chat WhatsApp, telepon, atau kunjungi showroom kami untuk konsultasi langsung.',
      cta_primary: 'Chat WhatsApp',
      cta_secondary: 'Lihat Lokasi',
    },
    usps: [
      {
        title: 'Respons Cepat',
        description: 'Tim kami akan merespons pertanyaan Anda dalam waktu maksimal 15 menit pada jam kerja.',
      },
      {
        title: 'Layanan 7 Hari',
        description: 'Kami buka setiap hari termasuk weekend untuk kenyamanan Anda.',
      },
      {
        title: 'Konsultasi Gratis',
        description: 'Dapatkan saran profesional tanpa biaya untuk pembelian atau penjualan mobil.',
      },
      {
        title: 'Kunjungan Ke Lokasi',
        description: 'Kami bisa datang ke lokasi Anda untuk inspeksi atau test drive.',
      },
    ],
    contactChannels: [
      { channel: 'WhatsApp', value: `+62 ${BUSINESS_PHONE.slice(2)}`, description: 'Chat langsung dengan tim kami' },
      { channel: 'Telepon', value: '+62 821-7499-6877', description: 'Senin - Minggu: 08.00 - 20.00 WIB' },
      { channel: 'Email', value: BUSINESS_EMAIL, description: 'Respons dalam 2 jam kerja' },
      { channel: 'Showroom', value: BUSINESS_ADDRESS, description: 'Kunjungi untuk test drive' },
    ],
    faq: [
      'Bagaimana proses pembelian mobil?',
      'Apa saja yang termasuk garansi?',
      'Berapa lama proses kredit?',
      'Apakah bisa trade-in?',
      'Bagaimana cara test drive?'
    ],
  },
];

export default function CopyContentPage() {
  const [copiedSection, setCopiedSection] = useState('');

  const copyText = (text: string, section: string) => {
    if (typeof navigator === 'undefined') return;
    navigator.clipboard.writeText(text);
    setCopiedSection(section);
    setTimeout(() => setCopiedSection(''), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl p-8 mb-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-100">Copy Guide</p>
            <h1 className="text-4xl font-bold mb-2">{BUSINESS_NAME} Copy & Content</h1>
            <p className="text-xl text-blue-100">Hero Headlines, USPs & Key Messages untuk setiap halaman</p>
          </div>
          <div className="bg-white/10 rounded-2xl p-6 self-stretch flex items-center gap-4">
            <Image src="/images/logo-nanggroe.svg" alt="Brand Logo" width={200} height={100} className="object-contain" />
            <div>
              <p className="text-sm text-blue-100">Tagline</p>
              <p className="text-lg font-semibold">{BUSINESS_TAGLINE}</p>
            </div>
          </div>
        </div>

        {/* Page Sections */}
        {pages.map((page) => {
          const Icon = page.icon;
          return (
            <div key={page.id} className="bg-white rounded-2xl p-8 mb-8 shadow-sm">
              {/* Page Title */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">{page.title}</h2>
              </div>

              {/* Hero Section */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-gray-900">Hero Section</h3>
                  <button
                    onClick={() => copyText(`${page.hero.headline}\n${page.hero.subheadline}`, `${page.id}-hero`)}
                    className="flex items-center gap-2 px-4 py-2 text-sm bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg transition-colors"
                  >
                    {copiedSection === `${page.id}-hero` ? (
                      <>
                        <Check className="w-4 h-4" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy Text
                      </>
                    )}
                  </button>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 mb-4">
                  <h4 className="text-2xl font-bold text-gray-900 mb-3">{page.hero.headline}</h4>
                  <p className="text-gray-700 text-lg leading-relaxed mb-4">{page.hero.subheadline}</p>
                  <div className="flex flex-wrap gap-3">
                    <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold">
                      {page.hero.cta_primary}
                    </button>
                    <button className="border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold">
                      {page.hero.cta_secondary}
                    </button>
                  </div>
                </div>
                {page.hero.trust_stats && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {page.hero.trust_stats.map((stat) => (
                      <div key={stat} className="bg-white border border-blue-200 rounded-lg p-4 text-center">
                        <p className="text-sm font-semibold text-blue-600">{stat}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* USPs */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Key USPs</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {page.usps.map((usp, idx) => (
                    <div key={usp.title} className="border border-gray-200 rounded-lg p-5 hover:border-blue-300 transition-colors">
                      <div className="flex items-start gap-3">
                        <div className="bg-blue-100 text-blue-600 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                          {idx + 1}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">{usp.title}</h4>
                          <p className="text-sm text-gray-600">{usp.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {page.howItWorks && (
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">How It Works</h3>
                  <div className="grid md:grid-cols-4 gap-4">
                    {page.howItWorks.map((step) => (
                      <div key={step.step} className="text-center">
                        <div className="bg-orange-100 text-orange-600 w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-3">
                          {step.step}
                        </div>
                        <h4 className="font-semibold text-gray-900 mb-2">{step.title}</h4>
                        <p className="text-sm text-gray-600">{step.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {page.features && (
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Features</h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    {page.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-3 text-gray-700">
                        <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {page.benefits && (
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Benefits</h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    {page.benefits.map((benefit) => (
                      <div key={benefit} className="flex items-center gap-3 text-gray-700">
                        <Check className="w-5 h-5 text-blue-600 flex-shrink-0" />
                        <span className="text-sm">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {page.requirements && (
                <div className="bg-blue-50 rounded-lg p-6 mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{page.requirements.title}</h3>
                  <ul className="space-y-2">
                    {page.requirements.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-gray-700">
                        <Check className="w-4 h-4 text-blue-600" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {page.process && (
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Process</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {page.process.map((step) => (
                      <div key={step.step} className="flex gap-4">
                        <div className="bg-green-100 text-green-600 w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                          {step.step}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">{step.title}</h4>
                          <p className="text-sm text-gray-600">{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {page.acceptedConditions && (
                <div className="bg-green-50 rounded-lg p-6 mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Kami Beli Semua Kondisi</h3>
                  <div className="grid md:grid-cols-3 gap-3">
                    {page.acceptedConditions.map((condition) => (
                      <div key={condition} className="flex items-center gap-2 text-gray-700">
                        <Check className="w-4 h-4 text-green-600" />
                        <span className="text-sm">{condition}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {page.contactChannels && (
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Contact Channels</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {page.contactChannels.map((contact) => (
                      <div key={contact.channel} className="border border-gray-200 rounded-lg p-5">
                        <h4 className="font-semibold text-gray-900 mb-1">{contact.channel}</h4>
                        <p className="text-blue-600 font-semibold mb-1">{contact.value}</p>
                        <p className="text-sm text-gray-600">{contact.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {page.faq && (
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Frequently Asked Questions</h3>
                  <ul className="space-y-2">
                    {page.faq.map((question) => (
                      <li key={question} className="text-sm text-gray-700">
                        • {question}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
