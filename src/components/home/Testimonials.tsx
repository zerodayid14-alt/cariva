'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  text: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Budi Santoso',
    role: 'Profesional Muda',
    image: '👨',
    text:
      'CARIVA membantu saya menemukan mobil impian dengan harga yang sangat kompetitif. Proses pembelian sangat mudah dan transparan, tanpa biaya tersembunyi. Saya sangat puas!',
    rating: 5,
  },
  {
    id: 2,
    name: 'Siti Nurhaliza',
    role: 'Ibu Rumah Tangga',
    image: '👩',
    text: 'Pelayanan customer service CARIVA luar biasa. Mereka membantu saya memahami setiap detail mobil dan tidak ada tekanan dalam proses jual beli. Terima kasih!',
    rating: 5,
  },
  {
    id: 3,
    name: 'Ahmad Wijaya',
    role: 'Pengusaha',
    image: '👨',
    text: 'Inspeksi 175 titik yang dilakukan CARIVA sangat detail. Saya merasa aman membeli mobil karena semua aspek sudah dicek secara menyeluruh.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Rini Kusuma',
    role: 'Karyawan Swasta',
    image: '👩',
    text: 'Garansi 1 tahun yang diberikan memberikan ketenangan pikiran. Ketika ada masalah kecil, CARIVA sangat responsif dan membantu menyelesaikannya dengan cepat.',
    rating: 5,
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentTestimonial = testimonials[currentIndex];

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Apa Kata Pelanggan Kami</h2>
        <p className="text-lg text-gray-600">Ribuan pelanggan puas telah mempercayai CARIVA untuk membeli mobil impian mereka</p>
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-8 min-h-80 flex flex-col justify-between">
          <div className="flex justify-start mb-4">
            <div className="bg-blue-100 p-3 rounded-full">
              <Quote size={32} className="text-blue-600" />
            </div>
          </div>

          <div className="flex gap-1 mb-4">
            {Array.from({ length: currentTestimonial.rating }).map((_, i) => (
              <Star key={`star-${i}-${currentTestimonial.id}`} size={20} className="fill-yellow-400 text-yellow-400" />
            ))}
          </div>

          <p className="text-lg text-gray-700 mb-8 italic">"{currentTestimonial.text}"</p>

          <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
            <div className="text-5xl">{currentTestimonial.image}</div>
            <div>
              <p className="font-semibold text-gray-900">{currentTestimonial.name}</p>
              <p className="text-sm text-gray-600">{currentTestimonial.role}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 mb-8">
          <button
            onClick={goToPrev}
            className="p-3 rounded-full border-2 border-gray-300 hover:border-blue-600 hover:bg-blue-50 transition-all duration-300"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={24} className="text-gray-700 hover:text-blue-600" />
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-blue-600 w-8' : 'bg-gray-300'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={goToNext}
            className="p-3 rounded-full border-2 border-gray-300 hover:border-blue-600 hover:bg-blue-50 transition-all duration-300"
            aria-label="Next testimonial"
          >
            <ChevronRight size={24} className="text-gray-700 hover:text-blue-600" />
          </button>
        </div>

        <div className="mt-12">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">Lebih Banyak Testimonial</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.slice(0, 4).map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-all duration-300"
              >
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={`testimonial-star-${i}-${testimonial.id}`} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 text-sm mb-4 line-clamp-3">{testimonial.text}</p>
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{testimonial.image}</div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{testimonial.name}</p>
                    <p className="text-xs text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
