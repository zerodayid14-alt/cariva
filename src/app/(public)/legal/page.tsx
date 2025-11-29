// Legal & Procedures Page

export const metadata = {
  title: 'Kebijakan & Persyaratan Transaksi - Nanggroe Mobil',
  description: 'Persyaratan transaksi kredit/titip jual, FAQ pelanggan, kebijakan privasi, serta Syarat & Ketentuan layanan Nanggroe Mobil.',
};

const sections = {
  requirements: {
    title: 'Persyaratan Transaksi Mobil',
    items: [
      {
        title: 'A. Persyaratan Pembelian Kredit (Perorangan)',
        description: 'Persyaratan ini wajib dipenuhi oleh pemohon kredit mobil baru maupun mobil bekas.',
        bullets: [
          'Identitas Diri & Keluarga:\n• Foto Copy KTP Suami dan Istri (bagi yang sudah menikah).\n• Foto Copy Kartu Keluarga (KK).\n• Foto Copy Akta Nikah/Cerai (jika ada).',
          'Bukti Penghasilan (Karyawan/PNS):\n• Foto Copy Slip Gaji (3 bulan terakhir).\n• Foto Copy Rekening Tabungan/Koran (3 bulan terakhir).',
          'Bukti Penghasilan (Wiraswasta/Profesional):\n• Foto Copy Surat Keterangan Usaha (SKU) atau Surat Izin Praktik.\n• Foto Copy Rekening Tabungan/Koran (6 bulan terakhir).',
          'Data Tempat Tinggal & Pajak:\n• Foto Copy PBB tahun terakhir atau bukti kepemilikan/sewa tempat tinggal.\n• Foto Copy NPWP.',
        ],
      },
      {
        title: 'B. Persyaratan Penjualan / Titip Jual Mobil',
        description: 'Dokumen yang harus diserahkan oleh pemilik unit yang akan dijual.',
        bullets: [
          'STNK asli dan masih berlaku.',
          'BPKB asli dan faktur pembelian.',
          'Fotokopi KTP pemilik sesuai nama di BPKB.',
          'Buku servis dan kunci cadangan (jika tersedia).',
          'Kuitansi kosong bermaterai yang sudah ditandatangani.',
          'Kondisi mobil dijamin bebas sengketa, kecelakaan berat, atau bekas banjir.',
        ],
      },
    ],
  },
  faq: {
    title: 'FAQ - Pertanyaan Umum Pelanggan',
    items: [
      {
        question: 'Apakah mobil yang saya lihat di website sudah pasti tersedia?',
        answer:
          'Ketersediaan unit mobil bekas dapat berubah cepat. Silakan hubungi Sales Executive kami segera dengan menyebutkan ID unit untuk konfirmasi stok terbaru sebelum datang ke lokasi.',
      },
      {
        question: 'Bagaimana prosedur untuk test drive atau melihat unit secara langsung?',
        answer:
          'Hubungi Sales kami untuk membuat janji temu. Kami akan menyiapkan unit pada waktu yang disepakati agar Anda bisa melihat atau test drive dengan nyaman.',
      },
      {
        question: 'Berapa lama proses STNK dan pengiriman unit?',
        answer:
          'Unit baru: STNK ±14 hari kerja setelah mobil diterima. Unit bekas: proses balik nama ±30-45 hari kerja. Pengiriman unit dilakukan setelah pelunasan (cash) atau setelah SPK turun (kredit).',
      },
      {
        question: 'Apakah ada garansi untuk mobil bekas?',
        answer:
          'Seluruh mobil kami sudah melalui inspeksi ketat dan bebas tabrakan fatal atau banjir. Beberapa unit pilihan memiliki garansi mesin & transmisi dari mitra asuransi (syarat berlaku).',
      },
    ],
  },
  privacy: {
    title: 'Kebijakan Privasi',
    effectiveDate: 'Tanggal Efektif: [Masukkan tanggal hari ini]',
    bullets: [
      'Kami mengumpulkan data sukarela (Nama, Email, No. HP, KTP) untuk transaksi dan data non-pribadi otomatis (IP address, browser) untuk analitik.',
      'Tujuan penggunaan data: memproses transaksi, meneruskan pengajuan kredit (dengan persetujuan), meningkatkan layanan situs, dan mengirimkan promosi jika Anda berlangganan.',
      'Kami tidak menjual, menukar, atau menyewakan data pribadi Anda. Data hanya dibagikan ke pihak yang terlibat langsung (bank/leasing) atau jika diwajibkan oleh hukum.',
    ],
  },
  terms: {
    title: 'Syarat & Ketentuan Layanan',
    bullets: [
      'Dengan menggunakan situs ini, Anda dianggap setuju dengan seluruh Syarat & Ketentuan.',
      'Kami bertindak sebagai platform perantara antara pembeli dan penjual. Kami menjamin akurasi informasi, namun kualitas akhir mobil menjadi tanggung jawab pihak penjual.',
      'Harga dan ketersediaan unit dapat berubah tanpa pemberitahuan. Harga OTR final dikonfirmasi langsung oleh Sales Executive.',
      'Ketentuan pembatalan (termasuk Booking Fee) mengikuti perjanjian jual beli antara pembeli dan mitra dealer. Booking Fee umumnya hangus bila pembatalan berasal dari pembeli.',
      'Konten, logo, teks, dan desain grafis dilindungi hak cipta dan merupakan milik eksklusif perusahaan.',
    ],
  },
};

export default function LegalPage() {
  return (
    <main className="bg-white">
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-blue-200">Dokumen Penting</p>
          <h1 className="text-4xl md:text-5xl font-bold">Persyaratan, FAQ, Kebijakan & Legal</h1>
          <p className="text-blue-100 text-lg max-w-3xl mx-auto">
            Draft template dokumen hukum & prosedur untuk operasional showroom. Konsultasikan dengan penasihat hukum profesional agar sesuai dengan peraturan Indonesia.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        {/* Requirements */}
        <section className="space-y-8">
          <SectionHeading title={sections.requirements.title} />
          <div className="space-y-6">
            {sections.requirements.items.map((item) => (
              <article key={item.title} className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
                  <p className="text-slate-600 text-sm mt-2">{item.description}</p>
                </div>
                <div className="space-y-4">
                  {item.bullets.map((text, idx) => (
                    <p key={idx} className="text-sm text-slate-700 whitespace-pre-line">
                      {text}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="space-y-6">
          <SectionHeading title={sections.faq.title} />
          <div className="space-y-4">
            {sections.faq.items.map((faq) => (
              <article key={faq.question} className="border border-slate-200 rounded-2xl p-5">
                <h3 className="text-lg font-semibold text-slate-900">Q: {faq.question}</h3>
                <p className="text-slate-600 mt-2">A: {faq.answer}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Privacy */}
        <section className="space-y-4">
          <SectionHeading title={sections.privacy.title} />
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3">
            <p className="text-sm font-semibold text-slate-700">{sections.privacy.effectiveDate}</p>
            {sections.privacy.bullets.map((text) => (
              <p key={text} className="text-sm text-slate-700">
                {text}
              </p>
            ))}
          </div>
        </section>

        {/* Terms */}
        <section className="space-y-4">
          <SectionHeading title={sections.terms.title} />
          <div className="bg-slate-900 text-slate-100 rounded-2xl p-6 space-y-3">
            {sections.terms.bullets.map((text) => (
              <p key={text} className="text-sm">
                • {text}
              </p>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function SectionHeading({ title }: { title: string }) {
  return (
    <div>
      <p className="text-sm uppercase tracking-[0.3em] text-blue-600">Dokumen Resmi</p>
      <h2 className="text-3xl font-bold text-slate-900">{title}</h2>
    </div>
  );
}
