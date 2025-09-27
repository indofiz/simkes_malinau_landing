import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Users, Clock } from "lucide-react";
import Image from "next/image";

export function Hero() {
  return (
    <section id="home" className="bg-gradient-to-br from-blue-50 to-green-50 py-12 sm:py-16 lg:py-20 pt-24 sm:pt-32 lg:pt-40 relative overflow-hidden">
      {/* Top Right Ornament */}
      <div className="absolute top-0 right-0 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 pointer-events-none">
        <Image
          src="/ornament-top-right.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      {/* Bottom Left Ornament */}
      <div className="absolute bottom-0 left-0 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 opacity-70 pointer-events-none">
        <Image
          src="/ornament-bottom-left.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <div className="space-y-6 lg:space-y-8">
            <div className="space-y-3 lg:space-y-4">
              <h1 className="text-4xl text-center sm:text-left sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight font-heading">
                Sistem Informasi{" "}
                <span className="text-brand-blue">Kesehatan</span>{" "}
                <span className="text-brand-green">Kab. Malinau</span>
              </h1>
              <p className="text-base text-center sm:text-left sm:text-lg lg:text-xl text-gray-600 leading-relaxed font-poppins">
                Solusi digitalisasi rumah sakit yang mengoptimalkan pelayanan kesehatan
                masyarakat Kabupaten Malinau dengan teknologi modern dan terintegrasi.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button
                size="lg"
                className="bg-brand-blue text-sm sm:text-base hover:bg-brand-blue/90 text-white group px-8 sm:px-12 lg:px-14 py-5 sm:py-6 lg:py-7 font-semibold"
                
              >
                Login Sekarang
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-brand-green text-sm sm:text-base bg-transparent text-brand-green hover:bg-brand-green hover:text-white px-8 sm:px-12 lg:px-14 py-5 sm:py-6 lg:py-7 font-semibold"
                
              >
                Download
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 lg:gap-8 pt-8 lg:pt-12">
              <div className="group text-center">
                <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-brand-blue to-brand-blue/80 rounded-full flex items-center justify-center mx-auto mb-3 lg:mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Shield className="h-4 w-4 sm:h-5 sm:w-5 lg:h-7 lg:w-7 text-white" />
                </div>
                <div className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 font-heading mb-1">100%</div>
                <div className="text-xs sm:text-sm text-gray-700 font-medium">Aman & Terpercaya</div>
              </div>

              <div className="group text-center">
                <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-brand-green to-brand-green/80 rounded-full flex items-center justify-center mx-auto mb-3 lg:mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Users className="h-4 w-4 sm:h-5 sm:w-5 lg:h-7 lg:w-7 text-white" />
                </div>
                <div className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 font-heading mb-1">10K+</div>
                <div className="text-xs sm:text-sm text-gray-700 font-medium">Pasien Terlayani</div>
              </div>

              <div className="group text-center">
                <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-brand-blue to-brand-blue/80 rounded-full flex items-center justify-center mx-auto mb-3 lg:mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Clock className="h-4 w-4 sm:h-5 sm:w-5 lg:h-7 lg:w-7 text-white" />
                </div>
                <div className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 font-heading mb-1">24/7</div>
                <div className="text-xs sm:text-sm text-gray-700 font-medium">Layanan</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative mt-8 lg:mt-0">
            <div className="relative aspect-square rounded-2xl lg:rounded-3xl overflow-hidden">
              <Image
                src="/HERO.png"
                alt="Sistem Informasi Kesehatan Kabupaten Malinau"
                fill
                className="object-cover"
                priority
                quality={100}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}