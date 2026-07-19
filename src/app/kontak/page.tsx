"use client";

import React, { useState } from "react";
import { motion, Variants } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { MapPin, Phone, Mail, Send, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function Kontak() {
  const [formData, setFormData] = useState({
    nama: "",
    institusi: "",
    kebutuhan: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const waNumber = "628123488664";
    const text = `Halo Pelangi Laundry, saya ${formData.nama} dari institusi ${formData.institusi}. Saya ingin berdiskusi mengenai kebutuhan laundry kami: ${formData.kebutuhan}`;
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, "_blank");
  };

  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  return (
    <>
      <section className="pt-32 pb-16 bg-surface-tint">
        <div className="container mx-auto px-6 max-w-7xl text-center">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-3xl mx-auto">
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-bold font-heading text-primary mb-6 leading-tight">
              Hubungi Kami
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-text-muted mb-8">
              Tim kami siap membantu mendiskusikan kebutuhan layanan pencucian linen untuk institusi Anda.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <Section id="kontak-info" bg="white">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Contact Details & Map */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <motion.h2 variants={fadeInUp} className="text-3xl font-bold font-heading text-primary mb-8">
              Informasi Kontak
            </motion.h2>
            
            <div className="space-y-6 mb-10">
              <motion.div variants={fadeInUp} className="flex items-start gap-4">
                <div className="bg-surface-tint p-3 rounded-lg text-accent">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-primary mb-1">Alamat Workshop</h3>
                  <p className="text-text-muted leading-relaxed">Jl. Kertajaya II no. 8, Surabaya<br />Jawa Timur, Indonesia</p>
                </div>
              </motion.div>
              
              <motion.div variants={fadeInUp} className="flex items-start gap-4">
                <div className="bg-surface-tint p-3 rounded-lg text-accent">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-primary mb-1">WhatsApp / Telepon</h3>
                  <p className="text-text-muted">0812-3488-664</p>
                </div>
              </motion.div>
              
              <motion.div variants={fadeInUp} className="flex items-start gap-4">
                <div className="bg-surface-tint p-3 rounded-lg text-accent">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-primary mb-1">Email</h3>
                  <p className="text-text-muted">bersaudarapelangi@gmail.com</p>
                </div>
              </motion.div>
            </div>

            <motion.div variants={fadeInUp} className="w-full h-64 rounded-xl overflow-hidden border border-border shadow-sm">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.653496030919!2d112.75389!3d-7.279!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fbfd0859c6b9%3A0xc60c326fb51e7fb2!2sJl.%20Kertajaya%20II%20No.8%2C%20Kertajaya%2C%20Kec.%20Gubeng%2C%20Kota%20SBY%2C%20Jawa%20Timur%2060282!5e0!3m2!1sen!2sid!4v1708149811520!5m2!1sen!2sid" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Peta Lokasi Pelangi Laundry"
              ></iframe>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="bg-surface-tint border border-border p-8 md:p-10 rounded-2xl shadow-sm h-fit">
            <h2 className="text-2xl font-bold font-heading text-primary mb-2">Kirim Pesan Cepat</h2>
            <p className="text-text-muted mb-8 text-sm">
              Isi form singkat ini, sistem kami akan membuatkan draf pesan WhatsApp otomatis untuk Anda.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="nama" className="block text-sm font-semibold text-primary mb-2">Nama Lengkap</label>
                <input 
                  type="text" 
                  id="nama" 
                  name="nama" 
                  value={formData.nama}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-border focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                  placeholder="Budi Santoso"
                />
              </div>
              
              <div>
                <label htmlFor="institusi" className="block text-sm font-semibold text-primary mb-2">Nama Institusi / Perusahaan</label>
                <input 
                  type="text" 
                  id="institusi" 
                  name="institusi" 
                  value={formData.institusi}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-border focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                  placeholder="Hotel Bintang / Spa Harmoni"
                />
              </div>
              
              <div>
                <label htmlFor="kebutuhan" className="block text-sm font-semibold text-primary mb-2">Detail Kebutuhan (Opsional)</label>
                <textarea 
                  id="kebutuhan" 
                  name="kebutuhan" 
                  value={formData.kebutuhan}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-border focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all resize-none"
                  placeholder="Contoh: Kami membutuhkan layanan cuci linen hotel sekitar 50kg/hari."
                />
              </div>
              
              <button 
                type="submit" 
                className="w-full inline-flex items-center justify-center gap-2 bg-whatsapp text-white font-semibold rounded-lg px-6 py-4 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
              >
                <Send size={20} />
                Lanjutkan ke WhatsApp
              </button>
            </form>
          </motion.div>
        </div>
      </Section>
    </>
  );
}
