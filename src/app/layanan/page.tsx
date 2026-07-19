"use client";

import { motion, Variants } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { Sparkles, Hotel, ShieldCheck, CheckCircle2, ArrowDownCircle, ArrowRight, ClipboardList, Zap, Users, Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function Layanan() {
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
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-3xl mx-auto">
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-bold font-heading text-primary mb-6 leading-tight">
              Layanan Cuci Profesional & Terstandarisasi
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-text-muted mb-8">
              Kami menangani linen kamar tidur, F&B, dan spa dengan protokol ketat, memastikan kebersihan maksimal, higienitas, dan kelancaran operasional institusi Anda.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <ArrowDownCircle size={32} className="mx-auto text-accent animate-bounce" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Detail Layanan Utama */}
      <Section id="layanan-utama" bg="white">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-surface-tint p-4 rounded-xl">
                <Sparkles size={40} className="text-primary" />
              </div>
              <h2 className="text-3xl font-bold font-heading text-primary">Linen Kamar (Room Linen)</h2>
            </div>
            <motion.p variants={fadeInUp} className="text-lg text-text-muted mb-6 leading-relaxed">
              Penanganan teliti untuk sprei, selimut, dan handuk hotel dengan standar kelembutan dan kebersihan maksimal.
            </motion.p>
            <ul className="space-y-3 mb-8">
              {["Pemisahan jalur cuci berdasarkan tingkat kekotoran", "Penggunaan chemical khusus penjaga serat dan warna kain", "Proses pelembutan khusus untuk handuk dan selimut", "Suhu air dan durasi cuci terkalibrasi"].map((item, i) => (
                <motion.li key={i} variants={fadeInUp} className="flex items-start gap-3">
                  <CheckCircle2 size={24} className="text-accent shrink-0" />
                  <span className="text-text">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          {/* Placeholder for Room Linen Photo */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative h-80 rounded-2xl bg-surface-tint border border-border flex items-center justify-center shadow-md">
            <span className="text-text-muted">Placeholder: Foto Penanganan Linen Kamar</span>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center flex-row-reverse md:flex-row-reverse mb-24">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="md:order-2">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-surface-tint p-4 rounded-xl">
                <Hotel size={40} className="text-primary" />
              </div>
              <h2 className="text-3xl font-bold font-heading text-primary">Linen F&B & Spa</h2>
            </div>
            <motion.p variants={fadeInUp} className="text-lg text-text-muted mb-6 leading-relaxed">
              Layanan efisien dan berkualitas tinggi untuk mendukung operasional harian restoran dan spa yang rentan terhadap noda membandel seperti minyak, bumbu, atau minyak pijat.
            </motion.p>
            <ul className="space-y-3 mb-8">
              {["Kualitas pencucian konsisten menjaga keawetan serat kain", "Deterjen khusus untuk menghilangkan noda membandel", "Proses setrika presisi untuk hasil rapi maksimal", "Packing higienis siap pakai"].map((item, i) => (
                <motion.li key={i} variants={fadeInUp} className="flex items-start gap-3">
                  <CheckCircle2 size={24} className="text-accent shrink-0" />
                  <span className="text-text">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          {/* Placeholder for F&B Photo */}
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="md:order-1 relative h-80 rounded-2xl bg-surface-tint border border-border flex items-center justify-center shadow-md">
            <span className="text-text-muted">Placeholder: Foto Linen Hotel/Restoran</span>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-surface-tint p-4 rounded-xl">
                <ShieldCheck size={40} className="text-primary" />
              </div>
              <h2 className="text-3xl font-bold font-heading text-primary">Manajemen Linen</h2>
            </div>
            <motion.p variants={fadeInUp} className="text-lg text-text-muted mb-6 leading-relaxed">
              Sistem pengelolaan linen terpadu untuk memastikan keamanan dan ketersediaan linen Anda. Kami mengurangi risiko linen tertukar atau hilang secara signifikan.
            </motion.p>
            <ul className="space-y-3">
              {["Pemisahan tegas berdasarkan jenis, warna, dan asal institusi", "Penggunaan air terfiltrasi untuk mencegah kerusakan warna", "Pencatatan sirkulasi (inventory tracking) yang ketat", "Pengelompokan dalam area penyortiran terdedikasi"].map((item, i) => (
                <motion.li key={i} variants={fadeInUp} className="flex items-start gap-3">
                  <CheckCircle2 size={24} className="text-accent shrink-0" />
                  <span className="text-text">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="bg-primary text-white p-10 rounded-3xl shadow-xl relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 opacity-10">
              <ShieldCheck size={200} />
            </div>
            <h3 className="text-2xl font-bold font-heading mb-4 relative z-10">SOP Pelangi Laundry</h3>
            <p className="mb-8 relative z-10 text-white/90">Alur kerja kami dirancang untuk efisiensi dan higienitas maksimal di setiap tahap.</p>
            
            <div className="space-y-4 relative z-10">
              {["1. Penerimaan & Penimbangan", "2. Penyortiran (Jenis, Warna, Tingkat Noda)", "3. Pencucian & Filtrasi Air", "4. Pengeringan Presisi", "5. Penyetrikaan & Pelipatan", "6. Pengemasan Higienis", "7. Pengiriman Terjadwal"].map((step, i) => (
                <div key={i} className="flex items-center gap-3 border-b border-white/20 pb-2 last:border-0">
                  <ArrowRight size={16} className="text-accent shrink-0" />
                  <span className="font-medium">{step}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 relative z-10 text-sm text-white/70 italic">
              *Detail SOP lengkap dapat dilampirkan dalam penawaran kerjasama
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Kelebihan Kami (Repeated from Home but styled differently as a recap) */}
      <Section id="kelebihan" bg="surface-tint" hasWave>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center mb-16 max-w-3xl mx-auto">
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold font-heading text-primary mb-4">Nilai Tambah Kami</motion.h2>
          <motion.p variants={fadeInUp} className="text-text-muted">Komitmen kami untuk memberikan lebih dari sekadar jasa kebersihan.</motion.p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Kualitas Mesin", desc: "Mesin industrial modern", icon: <Zap size={32} /> },
            { title: "SDM Ahli", desc: "Tim profesional & terlatih", icon: <Users size={32} /> },
            { title: "Diversey Chemical", desc: "Standar bahan kimia internasional", icon: <ShieldCheck size={32} /> },
            { title: "Tepat Waktu", desc: "Pengiriman sesuai jadwal", icon: <Clock size={32} /> }
          ].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }} className="bg-white p-6 rounded-2xl shadow-sm border border-border text-center hover:shadow-md transition-shadow">
              <div className="mx-auto bg-surface-tint w-16 h-16 rounded-full flex items-center justify-center text-primary mb-4">
                {item.icon}
              </div>
              <h4 className="font-bold font-heading text-lg mb-2 text-primary">{item.title}</h4>
              <p className="text-sm text-text-muted">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>
      
      {/* CTA SECTION */}
      <Section id="cta" bg="primary" className="text-center py-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="max-w-3xl mx-auto"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl font-bold font-heading mb-6 text-white">
            Butuh penawaran untuk institusi Anda?
          </motion.h2>
          <motion.div variants={fadeInUp}>
            <Button href="/kontak" variant="whatsapp" className="text-lg px-8 py-4 bg-white text-primary hover:bg-surface-tint">
              <MessageCircle size={24} className="mr-2 inline" />
              Hubungi Kami Sekarang
            </Button>
          </motion.div>
        </motion.div>
      </Section>
    </>
  );
}
