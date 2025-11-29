import Link from 'next/link';

export default function AboutPage() {
  const highlights = [
    'Inspeksi 175 titik untuk menjamin kualitas setiap unit',
    'Garansi 1 tahun dan dukungan layanan purna jual',
    'Transparansi harga, cicilan, dan histori servis',
    'Bersertifikat sebagai marketplace mobil terpercaya di Indonesia',
  ];

  return (
    <div className="space-y-12 px-6 py-16 md:px-12 lg:px-20 text-gray-800">
      <section className="space-y-4">
        <p className="text-sm uppercase tracking-widest text-blue-600">Tentang CARIVA</p>
        <h1 className="text-3xl font-semibold text-gray-900 md:text-4xl">Platform jual beli mobil modern dengan standar profesional</h1>
        <p className="text-lg text-gray-600 max-w-3xl">
          CARIVA menghadirkan pengalaman membeli mobil bekas dan baru secara digital tanpa mengurangi kepercayaan. Setiap unit diperiksa menyeluruh, didukung garansi resmi, serta dilengkapi laporan lengkap supaya Anda bisa membuat keputusan tepat.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/cars" className="rounded-full bg-blue-600 px-6 py-3 text-white text-sm font-semibold transition hover:bg-blue-700">
            Lihat Inventaris
          </Link>
          <Link href="/financing" className="rounded-full border border-blue-600 px-6 py-3 text-blue-600 text-sm font-semibold transition hover:bg-blue-50">
            Kalkulasi Pembiayaan
          </Link>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {highlights.map((item) => (
          <article key={item} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1">
            <p className="text-sm font-semibold text-gray-600">Keunggulan</p>
            <p className="mt-3 text-base font-medium text-gray-900">{item}</p>
          </article>
        ))}
      </section>

      <section className="rounded-3xl bg-blue-600 p-8 text-white md:grid md:grid-cols-2 md:items-center">
        <div>
          <p className="text-sm uppercase tracking-widest">Bergabung Dengan CARIVA</p>
          <h2 className="mt-3 text-2xl font-semibold">Tim transparan, profesional, dan siap membantu kapan pun</h2>
          <p className="mt-2 text-sm text-blue-100">
            Tim sales dan aftersales kami siap memberikan pendampingan penuh mulai pencarian, test drive, hingga serah terima. Pelaporan progres transparan dan realtime via WhatsApp.
          </p>
        </div>
        <div className="mt-6 md:mt-0">
          <p className="text-5xl font-bold">82%</p>
          <p className="text-sm uppercase tracking-wide text-blue-200">permintaan serah terima selesai dalam 3 hari kerja.</p>
        </div>
      </section>
    </div>
  );
}
