"use client";

import { motion, Variants } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { Target, Lightbulb, FileBadge, Building2, UserCircle, Briefcase, FileText } from "lucide-react";

export default function TentangKami() {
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
      {/* Header */}
      <section className="pt-32 pb-16 bg-surface-tint">
        <div className="container mx-auto px-6 max-w-7xl text-center">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-bold font-heading text-primary mb-4">
              Tentang Kami
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-text-muted max-w-2xl mx-auto">
              Lebih dari sekadar penyedia jasa cuci. Kami adalah rekan kerjasama terpercaya institusi Anda dalam menjaga kualitas, kebersihan, dan higienitas linen.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Visi & Misi */}
      <Section id="visi-misi" bg="white">
        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
            className="bg-primary text-white p-10 rounded-2xl shadow-lg relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Lightbulb size={120} />
            </div>
            <Lightbulb size={48} className="text-accent mb-6 relative z-10" />
            <h2 className="text-3xl font-bold font-heading mb-4 relative z-10">Visi Kami</h2>
            <p className="text-lg text-white/90 relative z-10 leading-relaxed">
              Menjadi pilihan utama dalam layanan laundry dengan memberikan kemudahan dan menghasilkan SDM yang handal melalui manajemen modern.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
            className="bg-surface-tint border border-border p-10 rounded-2xl relative"
          >
            <Target size={48} className="text-primary mb-6" />
            <h2 className="text-3xl font-bold font-heading text-primary mb-4">Misi Kami</h2>
            <ul className="space-y-4 text-text-muted">
              {[
                "Memberikan jasa laundry profesional dan berkualitas.",
                "Memberikan pelayanan penuh perhatian, tulus, dan ramah.",
                "Berorientasi pada kepuasan pelanggan secara berkesinambungan."
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-1.5 w-2 h-2 rounded-full bg-accent shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </Section>

      {/* Struktur Organisasi */}
      <Section id="struktur-organisasi" bg="surface-tint" hasWave>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold font-heading text-primary mb-12">
            Struktur Organisasi
          </motion.h2>
          
          <div className="flex flex-col items-center">
            {/* Top Level */}
            <motion.div variants={fadeInUp} className="bg-white px-8 py-4 rounded-xl shadow-sm border border-border flex flex-col items-center min-w-[200px]">
              <UserCircle size={32} className="text-primary mb-2" />
              <span className="font-bold text-primary">Pimpinan</span>
            </motion.div>
            
            <div className="w-px h-8 bg-border my-2"></div>
            
            {/* Middle Level */}
            <motion.div variants={fadeInUp} className="bg-white px-8 py-4 rounded-xl shadow-sm border border-border flex flex-col items-center min-w-[200px]">
              <Briefcase size={32} className="text-accent mb-2" />
              <span className="font-bold text-primary">Keuangan & Supervisi</span>
            </motion.div>
            
            <div className="w-px h-8 bg-border my-2"></div>
            
            {/* Bottom Level */}
            <motion.div variants={fadeInUp} className="bg-white px-8 py-4 rounded-xl shadow-sm border border-border flex flex-col items-center min-w-[200px]">
              <Building2 size={32} className="text-text-muted mb-2" />
              <span className="font-bold text-primary">Tim Produksi & Transportasi</span>
            </motion.div>
          </div>
        </motion.div>
      </Section>

      {/* Legalitas */}
      <Section id="legalitas" bg="white">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold font-heading text-primary mb-4">
            Legalitas & Kepatuhan
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-text-muted mb-12">
            Sebagai penyedia kerjasama B2B profesional, kami beroperasi dengan izin resmi dan terdaftar pada sistem perizinan pemerintah (OSS).
          </motion.p>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              "NIB",
              "NPWP",
              "SK Kemenkumham",
              "PM-K3L",
              "SPPL"
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="flex flex-col items-center justify-center p-6 bg-surface-tint rounded-xl border border-border hover:-translate-y-1 transition-transform cursor-default group"
                title="Dokumen legal tersedia berdasarkan permintaan untuk keperluan tender/kerjasama"
              >
                <FileBadge size={40} className="text-accent mb-3 group-hover:scale-110 transition-transform" />
                <span className="font-bold text-primary text-sm md:text-base">{item}</span>
              </motion.div>
            ))}
          </div>
          <motion.p variants={fadeInUp} className="text-sm text-text-muted mt-8 italic flex items-center justify-center gap-2">
            <FileText size={16} /> Salinan dokumen resmi tersedia bagi calon klien institusi yang membutuhkan verifikasi.
          </motion.p>
        </motion.div>
      </Section>
    </>
  );
}
