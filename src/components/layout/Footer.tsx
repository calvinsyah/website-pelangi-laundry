import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-5">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-primary font-bold text-xl">
                P
              </div>
              <span className="font-heading font-bold text-2xl text-white">
                Pelangi Laundry
              </span>
            </Link>
            <p className="text-white/80 mb-6 max-w-sm">
              Penyedia layanan kerjasama laundry profesional untuk hotel, restoran, spa, dan pusat kebugaran. Higienis, terjadwal, dan dipercaya oleh institusi ternama.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-heading font-semibold text-lg mb-6">Tautan Singkat</h3>
            <ul className="flex flex-col gap-3 text-white/80">
              <li>
                <Link href="/tentang-kami" className="hover:text-accent transition-colors">Tentang Kami</Link>
              </li>
              <li>
                <Link href="/layanan" className="hover:text-accent transition-colors">Layanan Kami</Link>
              </li>
              <li>
                <Link href="/galeri" className="hover:text-accent transition-colors">Galeri</Link>
              </li>
              <li>
                <Link href="/kerjasama" className="hover:text-accent transition-colors">Kerjasama</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="font-heading font-semibold text-lg mb-6">Hubungi Kami</h3>
            <ul className="flex flex-col gap-4 text-white/80">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="shrink-0 text-accent mt-0.5" />
                <span>Jl. Kertajaya II no. 8, Surabaya</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="shrink-0 text-accent" />
                <span>0812-3488-664</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="shrink-0 text-accent" />
                <span>bersaudarapelangi@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/60">
          <p>&copy; {new Date().getFullYear()} CV. Pelangi Sepuluh Bersaudara. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
