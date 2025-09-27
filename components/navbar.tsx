"use client";

import { Button } from "@/components/ui/button";
import { Menu, X, Phone, MapPin } from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Beranda", href: "#home" },
    { name: "Layanan", href: "#features" },
    { name: "Tentang", href: "#about" },
    { name: "Kontak", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100"
          : "bg-white shadow-sm border-b border-gray-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-18">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white shadow-sm border border-gray-100">
              <Image
                src="/logo-malinau.webp"
                alt="Logo Kabupaten Malinau"
                fill
                className="object-contain p-1"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-brand-blue font-heading leading-tight">
                SimKes
              </span>
              <span className="text-xs text-gray-600 font-medium">
                Kab. Malinau
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="px-4 py-2 text-gray-700 hover:text-brand-blue hover:bg-brand-blue/5 rounded-lg transition-all duration-200 font-medium"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Contact Info & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-gray-600">
              <Phone className="h-4 w-4 text-brand-green" />
              <span className="text-sm font-medium">0561-123456</span>
            </div>
            <div className="w-px h-6 bg-gray-300"></div>
            <Button className="bg-brand-green hover:bg-brand-green/90 text-white px-6 py-2 font-semibold shadow-sm">
              Login Pasien
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 text-gray-700" />
              ) : (
                <Menu className="h-6 w-6 text-gray-700" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-4 space-y-2 bg-white/95 backdrop-blur-md border-t border-gray-100">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-3 text-gray-700 hover:text-brand-blue hover:bg-brand-blue/5 rounded-lg transition-all duration-200 font-medium"
                >
                  {item.name}
                </a>
              ))}

              {/* Mobile Contact Info */}
              <div className="px-4 py-2 border-t border-gray-100 mt-3 pt-3">
                <div className="flex items-center space-x-2 text-gray-600 mb-3">
                  <Phone className="h-4 w-4 text-brand-green" />
                  <span className="text-sm font-medium">0561-123456</span>
                </div>
                <Button className="w-full bg-brand-green hover:bg-brand-green/90 text-white font-semibold">
                  Login Pasien
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}