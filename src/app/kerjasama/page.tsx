"use client";

import { motion, Variants } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { Handshake, Building, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function Kerjasama() {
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
              Jalin Kerjasama
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-text-muted mb-8">
              Kepercayaan dari berbagai institusi adalah bukti komitmen kami terhadap kualitas dan ketepatan waktu.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <Section id="mitra-utama" bg="white">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center max-w-4xl mx-auto mb-16">
          <motion.div variants={fadeInUp} className="mx-auto bg-surface-tint w-20 h-20 rounded-full flex items-center justify-center text-accent mb-6">
            <Handshake size={40} />
          </motion.div>
          <motion.h2 variants={fadeInUp} className="text-3xl font-bold font-heading text-primary mb-4">
            Dipercaya Oleh Grup Perhotelan Ternama
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-text-muted text-lg">
            Kami bangga menjadi bagian dari standar pelayanan prima rekan kerjasama kami, memastikan setiap tamu mendapatkan kenyamanan terbaik dari linen yang bersih dan segar.
          </motion.p>
        </motion.div>

        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={staggerContainer} 
          className="flex flex-wrap justify-center gap-8 md:gap-16"
        >
          {/* Logo Placeholders */}
          <motion.div variants={fadeInUp} className="group flex flex-col items-center">
            <div className="w-48 h-32 bg-surface-tint border border-border rounded-xl flex items-center justify-center mb-4 group-hover:shadow-md transition-shadow grayscale group-hover:grayscale-0">
              <span className="font-bold text-primary font-heading text-xl">LIFE STYLES HOTEL</span>
            </div>
          </motion.div>
          
          <motion.div variants={fadeInUp} className="group flex flex-col items-center">
            <div className="w-48 h-32 bg-surface-tint border border-border rounded-xl flex items-center justify-center mb-4 group-hover:shadow-md transition-shadow grayscale group-hover:grayscale-0">
              <span className="font-bold text-primary font-heading text-xl">THE LIFE HOTELS</span>
            </div>
          </motion.div>
          
          <motion.div variants={fadeInUp} className="group flex flex-col items-center opacity-50">
            <div className="w-48 h-32 border-2 border-dashed border-border rounded-xl flex items-center justify-center mb-4">
              <Building size={32} className="text-border" />
            </div>
            <span className="text-sm text-text-muted">Rekan Kerjasama Selanjutnya: Institusi Anda</span>
          </motion.div>
        </motion.div>
      </Section>

      <Section id="cta" bg="surface-tint" hasWave>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="max-w-3xl mx-auto text-center">
          <motion.h2 variants={fadeInUp} className="text-3xl font-bold font-heading text-primary mb-6">
            Mulai Kerjasama Bersama Kami
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg text-text-muted mb-10">
            Kami menyediakan layanan percobaan (trial) untuk membuktikan standar pencucian kami pada institusi Anda.
          </motion.p>
          <motion.div variants={fadeInUp}>
            <Button href="/kontak" variant="primary" className="text-lg px-8 py-4">
              Ajukan Kerjasama
            </Button>
          </motion.div>
        </motion.div>
      </Section>
    </>
  );
}
