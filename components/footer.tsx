import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, Globe } from "lucide-react";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Organization Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-4">
              <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white/10 backdrop-blur-sm border border-white/20">
                <Image
                  src="/logo-malinau.webp"
                  alt="Logo Kabupaten Malinau"
                  fill
                  className="object-contain p-2"
                />
              </div>
              <div>
                <span className="text-2xl font-bold font-heading text-white">SimKes</span>
                <p className="text-brand-green font-medium">Kabupaten Malinau</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed max-w-md">
              Sistem Informasi Kesehatan Kabupaten Malinau yang menghadirkan layanan kesehatan digital untuk masyarakat dengan teknologi modern dan terpercaya.
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <Globe className="h-4 w-4 text-brand-green" />
              <span>Melayani seluruh Kabupaten Malinau, Kalimantan Utara</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white font-heading border-l-4 border-brand-green pl-4">
              Layanan Utama
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-300 hover:text-brand-green transition-colors flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-brand-green rounded-full"></span>
                  <span>Panggilan Darurat</span>
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-brand-green transition-colors flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-brand-green rounded-full"></span>
                  <span>Booking Online</span>
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-brand-green transition-colors flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-brand-green rounded-full"></span>
                  <span>Cek Antrian</span>
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-brand-green transition-colors flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-brand-green rounded-full"></span>
                  <span>Informasi Obat</span>
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-brand-green transition-colors flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-brand-green rounded-full"></span>
                  <span>Ketersediaan Kamar</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white font-heading border-l-4 border-brand-blue pl-4">
              Hubungi Kami
            </h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-brand-blue mt-1 flex-shrink-0" />
                <div className="text-gray-300">
                  <p className="font-medium text-white">RSUD Kabupaten Malinau</p>
                  <p className="text-sm">Jl. Kesehatan No. 123</p>
                  <p className="text-sm">Malinau, Kalimantan Utara 77511</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-brand-green flex-shrink-0" />
                <div className="text-gray-300">
                  <p className="font-medium text-white">0551-123-456</p>
                  <p className="text-sm">24/7 Emergency Hotline</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-brand-blue flex-shrink-0" />
                <div className="text-gray-300">
                  <p className="font-medium text-white">info@simkes-malinau.id</p>
                  <p className="text-sm">Layanan Informasi</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0">
            <div className="text-center lg:text-left">
              <p className="text-gray-400 text-sm">
                © 2024 Pemerintah Kabupaten Malinau. Sistem Informasi Kesehatan.
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Dikembangkan untuk melayani masyarakat Kalimantan Utara
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-8">
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-brand-blue transition-colors p-2 rounded-lg hover:bg-white/10">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-brand-blue transition-colors p-2 rounded-lg hover:bg-white/10">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-brand-green transition-colors p-2 rounded-lg hover:bg-white/10">
                  <Instagram className="h-5 w-5" />
                </a>
              </div>

              <div className="flex space-x-6 text-sm">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Kebijakan Privasi
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Syarat Layanan
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}