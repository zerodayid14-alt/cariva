import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getCarBySlug } from '@/lib/data-service';
import { formatPrice, formatNumber } from '@/lib/utils';
// import { StructuredData, StructuredDataHelpers } from '@/lib/structured-data';

interface CarDetailPageProps {
  params: { slug: string };
}

export default function CarDetailPage({ params }: CarDetailPageProps) {
  const car = getCarBySlug(params.slug);

  if (!car) {
    notFound();
  }

  const priceLabel = car.priceFormatted || formatPrice(car.priceOtr);

  return (
    <>
      {/* Structured Data for SEO */}
      {/* <StructuredData data={StructuredDataHelpers.vehicle(car)} />
      <StructuredData data={StructuredDataHelpers.organization()} /> */}
      
      <main className="bg-gray-50 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <p className="text-sm text-blue-600 font-semibold">{car.brand}</p>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">{car.model}</h1>
          <p className="text-gray-500 mt-1">
            {car.year} • {car.condition} • {car.transmission}
          </p>
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="relative w-full h-80 rounded-2xl overflow-hidden bg-white">
              <Image
                src={car.photos[0] || '/images/placeholder-car.jpg'}
                alt={car.model}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
                loading="lazy"
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/8A8A"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {car.photos.slice(1, 4).map((photo) => (
                <div key={photo} className="relative h-24 rounded-xl overflow-hidden">
                  <Image src={photo} alt={`${car.model} gallery`} fill className="object-cover" loading="lazy" />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-6">
            <div>
              <p className="text-sm text-slate-500">Harga</p>
              <p className="text-3xl font-bold text-blue-600">{priceLabel}</p>
              {car.installmentEstimate && (
                <p className="text-xs text-slate-500 mt-1">
                  Cicilan mulai Rp {formatNumber(car.installmentEstimate)} / bulan
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <InfoRow label="Kilometer" value={car.mileageKm ? `${formatNumber(car.mileageKm)} KM` : 'Baru'} />
              <InfoRow label="Transmisi" value={car.transmission} />
              <InfoRow label="Bahan Bakar" value={car.fuelType} />
              <InfoRow label="Stok" value={`${car.stock} unit`} />
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-900 mb-2">Fitur Unggulan</p>
              <ul className="grid grid-cols-2 gap-2 text-sm text-slate-600">
                {car.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <span className="text-blue-500">•</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '6282174996877'}?text=${encodeURIComponent(
                  `Halo Admin, saya tertarik dengan ${car.brand} ${car.model} ${car.year}. Apakah unitnya masih tersedia?`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center w-full px-4 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700"
              >
                Tanya via WhatsApp
              </a>
              <button 
                onClick={() => {
                  const message = `Halo Admin, saya mau ajukan test drive untuk ${car.brand} ${car.model} ${car.year}. Kapan bisa jadwal?`;
                  const whatsappUrl = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '6282174996877'}?text=${encodeURIComponent(message)}`;
                  window.open(whatsappUrl, '_blank');
                }}
                className="w-full px-4 py-3 border border-blue-200 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 cursor-pointer"
              >
                Ajukan Test Drive
              </button>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Deskripsi</h2>
          <p className="text-slate-600 leading-relaxed">{car.description}</p>
        </section>
      </div>
    </main>
    </>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-slate-50 rounded-xl px-4 py-3">
      <p className="text-xs uppercase tracking-wide text-slate-400">{label}</p>
      <p className="text-sm font-semibold text-slate-900 mt-1">{value}</p>
    </div>
  );
}
