"use client";

import { motion, Variants } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/layout/Section";
import { ShieldCheck, Sparkles, Hotel, CheckCircle, Clock, Users, Zap, ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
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
      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-surface-tint">
        {/* Background decorative wave */}
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none -translate-y-1/4 translate-x-1/4">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary w-full h-full" preserveAspectRatio="none">
            <path d="M0 50 Q 25 25 50 50 T 100 50" stroke="currentColor" strokeWidth="1" fill="none" transform="scale(2) translate(-25, 0)"/>
            <path d="M0 60 Q 25 35 50 60 T 100 60" stroke="currentColor" strokeWidth="1" fill="none" transform="scale(2) translate(-25, 0)"/>
          </svg>
        </div>

        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="max-w-2xl mx-auto lg:mx-0 text-center lg:text-left"
            >
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 border border-primary/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Jasa Laundry B2B Profesional Surabaya
              </motion.div>
              <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-primary mb-6 leading-tight">
                Pusat Kerjasama Laundry untuk Institusi Anda
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-lg md:text-xl text-text-muted mb-10 max-w-xl mx-auto lg:mx-0">
                Memberikan standar kebersihan tertinggi untuk Hotel, Restoran, Spa, dan Pusat Kebugaran. Higienis, tersertifikasi, dan tepat waktu.
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Button href="/kontak" variant="whatsapp" icon={<MessageCircle size={20} />} className="w-full sm:w-auto text-lg px-8">
                  Mulai Kerjasama
                </Button>
                <Button href="/layanan" variant="secondary" className="w-full sm:w-auto text-lg px-8 group">
                  Lihat Layanan <ArrowRight size={18} className="ml-2 inline-block group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
            </motion.div>

            {/* Hero Image / Composition */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="relative hidden lg:block"
            >
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl bg-white border border-border">
                <div className="w-full h-full flex flex-col items-center justify-center text-text-muted/60 bg-surface-tint/50">
                   <Hotel size={64} className="mb-4 text-border" />
                   <p className="font-medium font-heading">Placeholder: Foto Operasional / Fasilitas</p>
                </div>
              </div>
              
              {/* Floating Badge */}
              <motion.div 
                animate={{ y: [0, -10, 0] }} 
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl border border-border flex items-center gap-4 z-20"
              >
                <div className="bg-accent/20 p-3 rounded-full text-accent">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <p className="font-bold text-primary">Sertifikasi Resmi</p>
                  <p className="text-sm text-text-muted">Standar Hospitality Premium</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="py-8 bg-white border-b border-border">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-70">
            <div className="flex items-center gap-2 text-text font-medium grayscale hover:grayscale-0 transition-all duration-300">
              <ShieldCheck className="text-accent" />
              <span>Berizin Resmi (NIB & NPWP)</span>
            </div>
            <div className="flex items-center gap-2 text-text font-bold text-xl grayscale hover:grayscale-0 transition-all duration-300">
              LIFE HOTELS GROUP
            </div>
            {/* Add more placeholders as needed */}
          </div>
        </div>
      </section>

      {/* PILAR LAYANAN */}
      <Section id="layanan" hasWave>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold font-heading text-primary mb-4">Layanan Kami</motion.h2>
          <motion.p variants={fadeInUp} className="text-text-muted max-w-2xl mx-auto">
            Solusi kebersihan linen yang disesuaikan dengan standar industri dan kebutuhan spesifik institusi Anda.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Linen Kamar (Room Linen)",
              desc: "Standar kebersihan tinggi untuk kenyamanan tamu, memastikan sprei dan handuk selalu bersih dan segar.",
              icon: <Sparkles size={40} className="text-accent mb-6" />
            },
            {
              title: "Linen F&B (Food & Beverage)",
              desc: "Pencucian khusus untuk taplak meja, serbet, dan seragam yang rentan terkena noda membandel.",
              icon: <Hotel size={40} className="text-accent mb-6" />
            },
            {
              title: "Manajemen Linen",
              desc: "Pemisahan berdasarkan jenis/warna/vendor, minimalisir risiko linen tertukar atau hilang.",
              icon: <ShieldCheck size={40} className="text-accent mb-6" />
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeInUp}
              className="bg-white p-8 rounded-2xl shadow-sm border border-border hover:-translate-y-1 hover:shadow-md transition-all duration-300 group"
            >
              <div className="group-hover:scale-110 transition-transform duration-300 origin-left">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold font-heading text-primary mb-3">{item.title}</h3>
              <p className="text-text-muted mb-6">{item.desc}</p>
              <Link href="/layanan" className="inline-flex items-center text-primary font-medium group-hover:text-accent transition-colors">
                Pelajari lebih lanjut <ArrowRight size={16} className="ml-1" />
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* KELEBIHAN KAMI */}
      <Section id="kelebihan" bg="surface-tint">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold font-heading text-primary mb-6">
              Mengapa Memilih Pelangi Laundry?
            </motion.h2>
            <div className="space-y-6 mt-8">
              {[
                { title: "Fasilitas & Peralatan Berkualitas", desc: "Mesin cuci industrial modern dan pengering presisi.", icon: <Zap size={24} className="text-accent" /> },
                { title: "Karyawan Berpengalaman", desc: "Tim ahli yang memahami standar perlakuan setiap jenis kain.", icon: <Users size={24} className="text-accent" /> },
                { title: "Teknologi Terkini & APD", desc: "Penggunaan chemical Diversey standar internasional dan APD lengkap.", icon: <ShieldCheck size={24} className="text-accent" /> },
                { title: "Jadwal Terjadwal", desc: "Pengambilan dan pengiriman on-time untuk kelancaran operasional.", icon: <Clock size={24} className="text-accent" /> }
              ].map((item, i) => (
                <motion.div key={i} variants={fadeInUp} className="flex gap-4">
                  <div className="mt-1 bg-white p-2 rounded-full shadow-sm h-fit">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-primary mb-1">{item.title}</h4>
                    <p className="text-text-muted">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* Bento Grid Photo Placement */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 grid-rows-2 gap-4 h-[500px]"
          >
            <div className="row-span-2 col-span-1 rounded-2xl overflow-hidden bg-white border border-border shadow-sm flex items-center justify-center relative group">
              <div className="text-center p-4 text-text-muted transition-transform duration-500 group-hover:scale-105">
                <Zap size={40} className="mx-auto mb-3 text-border" />
                <p className="font-heading font-medium">Placeholder: Mesin Industrial</p>
              </div>
              <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-300" />
            </div>
            
            <div className="col-span-1 rounded-2xl overflow-hidden bg-white border border-border shadow-sm flex items-center justify-center relative group">
              <div className="text-center p-4 text-text-muted transition-transform duration-500 group-hover:scale-105">
                <Users size={32} className="mx-auto mb-2 text-border" />
                <p className="font-heading font-medium text-sm">Placeholder: Tim Ahli</p>
              </div>
              <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-300" />
            </div>

            <div className="col-span-1 rounded-2xl overflow-hidden bg-white border border-border shadow-sm flex items-center justify-center relative group">
              <div className="text-center p-4 text-text-muted transition-transform duration-500 group-hover:scale-105">
                <Clock size={32} className="mx-auto mb-2 text-border" />
                <p className="font-heading font-medium text-sm">Placeholder: Armada Pengiriman</p>
              </div>
              <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-300" />
            </div>
          </motion.div>
        </div>
      </Section>

      {/* CTA SECTION */}
      <Section id="cta" bg="primary" className="text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="max-w-3xl mx-auto"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold font-heading mb-6">
            Siap Meningkatkan Kualitas Linen Anda?
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg text-white/80 mb-10">
            Diskusikan kebutuhan laundry institusi Anda sekarang. Tim kami siap memberikan solusi terbaik.
          </motion.p>
          <motion.div variants={fadeInUp}>
            <Button href="/kontak" variant="whatsapp" className="text-lg px-8 py-4">
              <MessageCircle size={24} className="mr-2 inline" />
              Hubungi Kami Sekarang
            </Button>
          </motion.div>
        </motion.div>
      </Section>
    </>
  );
}
