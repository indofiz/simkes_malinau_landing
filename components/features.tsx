import { Button } from "@/components/ui/button";
import { Phone, Calendar, Clock, Pill, Bed, Star } from "lucide-react";

export function Features() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-heading">
            Fitur Layanan{" "}
            <span className="text-brand-blue">Pasien</span>
          </h2>
          <p className="text-xl text-gray-600">
            Kemudahan akses layanan kesehatan untuk masyarakat Kabupaten Malinau
          </p>
        </div>

        {/* Feature 1 - Emergency Call */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <span className="text-5xl font-bold text-brand-blue/20">01</span>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 font-heading">
                <span className="text-brand-blue">Panggilan darurat</span> ambulans dalam satu sentuhan tombol
              </h3>
            </div>
            <p className="text-lg text-gray-600 leading-relaxed">
              Hubungi ambulans dengan mudah dan cepat melalui tombol darurat. Sistem akan langsung mengirim lokasi Anda ke tim medis terdekat.
            </p>
            <Button variant="outline" className="border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white">
              Pelajari Lebih Lanjut
            </Button>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-brand-blue/10 to-brand-blue/5 rounded-3xl p-8">
              <div className="bg-white rounded-2xl shadow-xl p-6 max-w-sm mx-auto">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Phone className="h-5 w-5 text-brand-blue" />
                    <span className="font-semibold text-gray-900">Panggilan Darurat</span>
                  </div>
                  <div className="w-3 h-3 bg-brand-blue rounded-full animate-pulse"></div>
                </div>
                <div className="space-y-3">
                  <div className="bg-brand-blue/5 rounded-lg p-4 text-center">
                    <div className="w-16 h-16 bg-brand-blue rounded-full flex items-center justify-center mx-auto mb-3">
                      <Phone className="h-8 w-8 text-white" />
                    </div>
                    <div className="text-lg font-bold text-brand-blue">DARURAT</div>
                    <div className="text-sm text-gray-600">Tekan untuk panggil ambulans</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Lokasi</span>
                      <span className="text-sm font-medium text-brand-green">Terdeteksi</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 2 - Easy Booking */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="lg:order-2 space-y-6">
            <div className="flex items-center space-x-3">
              <span className="text-5xl font-bold text-brand-green/20">02</span>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 font-heading">
                <span className="text-brand-green">Reservasi mudah</span> tanpa perlu antri panjang
              </h3>
            </div>
            <p className="text-lg text-gray-600 leading-relaxed">
              Booking jadwal konsultasi dengan dokter favorit Anda secara online. Pilih waktu yang sesuai dan konfirmasi langsung melalui aplikasi.
            </p>
            <Button variant="outline" className="border-brand-green text-brand-green hover:bg-brand-green hover:text-white">
              Pelajari Lebih Lanjut
            </Button>
          </div>
          <div className="lg:order-1 relative">
            <div className="bg-gradient-to-br from-brand-green/10 to-brand-green/5 rounded-3xl p-8">
              <div className="bg-white rounded-2xl shadow-xl p-6 max-w-sm mx-auto">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5 text-brand-green" />
                    <span className="font-semibold text-gray-900">Booking Jadwal</span>
                  </div>
                  <div className="w-3 h-3 bg-brand-green rounded-full"></div>
                </div>
                <div className="space-y-3">
                  <div className="bg-brand-green/5 rounded-lg p-3">
                    <div className="text-sm font-medium text-gray-900 mb-2">Dr. Ahmad Susanto</div>
                    <div className="text-xs text-gray-600 mb-2">Spesialis Penyakit Dalam</div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Tersedia</span>
                      <span className="text-sm font-medium text-brand-green">Senin, 10:00</span>
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-sm font-medium text-gray-900 mb-2">Dr. Siti Nurhaliza</div>
                    <div className="text-xs text-gray-600 mb-2">Spesialis Anak</div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Tersedia</span>
                      <span className="text-sm font-medium text-brand-green">Selasa, 14:00</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 3 - Queue Tracking */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <span className="text-5xl font-bold text-brand-blue/20">03</span>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 font-heading">
                <span className="text-brand-blue">Lacak antrian</span> secara real-time
              </h3>
            </div>
            <p className="text-lg text-gray-600 leading-relaxed">
              Pantau posisi antrian Anda secara langsung melalui aplikasi. Tidak perlu menunggu di rumah sakit, Anda bisa datang tepat waktu.
            </p>
            <Button variant="outline" className="border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white">
              Pelajari Lebih Lanjut
            </Button>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-brand-blue/10 to-brand-blue/5 rounded-3xl p-8">
              <div className="bg-white rounded-2xl shadow-xl p-6 max-w-sm mx-auto">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-brand-blue" />
                    <span className="font-semibold text-gray-900">Antrian Saya</span>
                  </div>
                  <div className="bg-brand-blue text-white text-xs px-2 py-1 rounded">Live</div>
                </div>
                <div className="space-y-4">
                  <div className="bg-brand-blue/5 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold text-brand-blue mb-1">05</div>
                    <div className="text-sm text-gray-600">Nomor Antrian Anda</div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Antrian Saat Ini</span>
                      <span className="text-sm font-bold text-brand-green">03</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Estimasi Waktu</span>
                      <span className="text-sm font-bold text-orange-500">10 menit</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 4 - Medicine Check */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="lg:order-2 space-y-6">
            <div className="flex items-center space-x-3">
              <span className="text-5xl font-bold text-brand-green/20">04</span>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 font-heading">
                <span className="text-brand-green">Cek ketersediaan</span> obat secara online
              </h3>
            </div>
            <p className="text-lg text-gray-600 leading-relaxed">
              Periksa stok obat yang Anda butuhkan sebelum datang ke rumah sakit. Hemat waktu dan pastikan obat tersedia.
            </p>
            <Button variant="outline" className="border-brand-green text-brand-green hover:bg-brand-green hover:text-white">
              Pelajari Lebih Lanjut
            </Button>
          </div>
          <div className="lg:order-1 relative">
            <div className="bg-gradient-to-br from-brand-green/10 to-brand-green/5 rounded-3xl p-8">
              <div className="bg-white rounded-2xl shadow-xl p-6 max-w-sm mx-auto">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Pill className="h-5 w-5 text-brand-green" />
                    <span className="font-semibold text-gray-900">Stok Obat</span>
                  </div>
                  <div className="w-3 h-3 bg-brand-green rounded-full"></div>
                </div>
                <div className="space-y-3">
                  <div className="bg-brand-green/5 rounded-lg p-3">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-gray-900">Paracetamol</span>
                      <span className="text-xs bg-brand-green text-white px-2 py-1 rounded">Tersedia</span>
                    </div>
                    <div className="text-xs text-gray-600">Stok: 150 tablet</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-gray-900">Amoxicillin</span>
                      <span className="text-xs bg-orange-500 text-white px-2 py-1 rounded">Terbatas</span>
                    </div>
                    <div className="text-xs text-gray-600">Stok: 25 kapsul</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-gray-900">Vitamin C</span>
                      <span className="text-xs bg-brand-green text-white px-2 py-1 rounded">Tersedia</span>
                    </div>
                    <div className="text-xs text-gray-600">Stok: 200 tablet</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 5 - Room Availability */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <span className="text-5xl font-bold text-brand-blue/20">05</span>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 font-heading">
                <span className="text-brand-blue">Cek kamar</span> yang tersedia untuk rawat inap
              </h3>
            </div>
            <p className="text-lg text-gray-600 leading-relaxed">
              Lihat ketersediaan kamar rawat inap secara real-time. Pilih tipe kamar sesuai kebutuhan dan anggaran Anda.
            </p>
            <Button variant="outline" className="border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white">
              Pelajari Lebih Lanjut
            </Button>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-brand-blue/10 to-brand-blue/5 rounded-3xl p-8">
              <div className="bg-white rounded-2xl shadow-xl p-6 max-w-sm mx-auto">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Bed className="h-5 w-5 text-brand-blue" />
                    <span className="font-semibold text-gray-900">Ketersediaan Kamar</span>
                  </div>
                  <div className="w-3 h-3 bg-brand-blue rounded-full"></div>
                </div>
                <div className="space-y-3">
                  <div className="bg-brand-blue/5 rounded-lg p-3">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-gray-900">Kelas 1</span>
                      <span className="text-xs bg-brand-green text-white px-2 py-1 rounded">3 Tersedia</span>
                    </div>
                    <div className="text-xs text-gray-600">AC, TV, Kamar Mandi Dalam</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-gray-900">Kelas 2</span>
                      <span className="text-xs bg-brand-green text-white px-2 py-1 rounded">5 Tersedia</span>
                    </div>
                    <div className="text-xs text-gray-600">AC, TV</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-gray-900">Kelas 3</span>
                      <span className="text-xs bg-red-500 text-white px-2 py-1 rounded">Penuh</span>
                    </div>
                    <div className="text-xs text-gray-600">Kipas Angin</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 6 - Rating System */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="lg:order-2 space-y-6">
            <div className="flex items-center space-x-3">
              <span className="text-5xl font-bold text-brand-green/20">06</span>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 font-heading">
                <span className="text-brand-green">Berikan rating</span> untuk dokter dan fasilitas
              </h3>
            </div>
            <p className="text-lg text-gray-600 leading-relaxed">
              Bantu pasien lain dengan memberikan penilaian terhadap pelayanan dokter, perawat, dan fasilitas rumah sakit secara mudah.
            </p>
            <Button variant="outline" className="border-brand-green text-brand-green hover:bg-brand-green hover:text-white">
              Pelajari Lebih Lanjut
            </Button>
          </div>
          <div className="lg:order-1 relative">
            <div className="bg-gradient-to-br from-brand-green/10 to-brand-green/5 rounded-3xl p-8">
              <div className="bg-white rounded-2xl shadow-xl p-6 max-w-sm mx-auto">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Star className="h-5 w-5 text-brand-green" />
                    <span className="font-semibold text-gray-900">Beri Rating</span>
                  </div>
                  <div className="w-3 h-3 bg-brand-green rounded-full"></div>
                </div>
                <div className="space-y-4">
                  <div className="bg-brand-green/5 rounded-lg p-3">
                    <div className="text-sm font-medium text-gray-900 mb-2">Dr. Ahmad Susanto</div>
                    <div className="flex space-x-1 mb-2">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    </div>
                    <div className="text-xs text-gray-600">Pelayanan sangat baik</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-sm font-medium text-gray-900 mb-2">Fasilitas Ruang Tunggu</div>
                    <div className="flex space-x-1 mb-2">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <Star className="h-4 w-4 text-gray-300" />
                    </div>
                    <div className="text-xs text-gray-600">Bersih dan nyaman</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-brand-blue to-brand-green rounded-2xl p-12 text-white">
            <div className="max-w-3xl mx-auto space-y-8">
              <div className="space-y-4">
                <h3 className="text-3xl md:text-4xl font-bold font-heading">
                  Mulai Gunakan SimKes Hari Ini
                </h3>
                <p className="text-lg text-blue-100 leading-relaxed">
                  Rasakan kemudahan akses layanan kesehatan di Kabupaten Malinau.
                  Login untuk pasien terdaftar atau download aplikasi mobile.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-brand-green text-white hover:bg-brand-green/90 px-10 py-6 text-lg font-semibold">
                  Login Pasien
                </Button>
                <Button variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-brand-blue px-10 py-6 text-lg font-semibold">
                  Download App
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}