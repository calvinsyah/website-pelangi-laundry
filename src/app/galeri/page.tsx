"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { X, ZoomIn, Play } from "lucide-react";
import { Section } from "@/components/layout/Section";

// Temporary placeholder data until real images are provided
const galleryItems = [
  { id: 1, title: "Mesin Cuci Industrial Utama", category: "Peralatan", placeholderId: "mesin-1" },
  { id: 2, title: "Extractor & Dryer", category: "Peralatan", placeholderId: "mesin-2" },
  { id: 3, title: "Tandon Filtrasi Air", category: "Fasilitas", placeholderId: "tandon" },
  { id: 4, title: "Area Penyetrikaan", category: "Aktivitas", placeholderId: "setrika" },
  { id: 5, title: "Proses Pelipatan & Packing", category: "Aktivitas", placeholderId: "packing" },
  { id: 6, title: "Armada Pengiriman", category: "Transportasi", placeholderId: "armada" },
];

export default function Galeri() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const selectedItem = galleryItems.find(item => item.id === selectedImage);

  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <>
      <section className="pt-32 pb-16 bg-surface-tint">
        <div className="container mx-auto px-6 max-w-7xl text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="max-w-3xl mx-auto">
            <motion.h1 className="text-4xl md:text-5xl font-bold font-heading text-primary mb-6 leading-tight">
              Galeri & Fasilitas
            </motion.h1>
            <motion.p className="text-lg text-text-muted mb-8">
              Lihat langsung peralatan industrial, standar operasional, dan aktivitas di balik kebersihan linen institusi Anda.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <Section id="featured-video" bg="surface-tint">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border border-border group bg-black flex items-center justify-center">
            {/* Placeholder for the actual video element */}
            {/* <video src="/video-profil.mp4" autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-500" /> */}
            
            <div className="text-center text-white/80 z-10 p-8 relative">
              <Play size={72} className="mx-auto mb-6 text-white/60" />
              <h3 className="font-heading font-bold text-2xl text-white mb-2">Video Profil Operasional</h3>
              <p className="text-white/60 max-w-md mx-auto">Video autoplay yang menampilkan aktivitas pencucian industrial standar tinggi kami.</p>
            </div>
            
            {/* Gradient Overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-60" />
          </div>
        </motion.div>
      </Section>

      <Section id="gallery-grid" bg="white">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer bg-surface-tint border border-border flex items-center justify-center shadow-sm hover:shadow-md transition-shadow"
              onClick={() => setSelectedImage(item.id)}
            >
              {/* Image Placeholder */}
              <div className="text-center p-6 text-text-muted/60 transition-transform duration-500 group-hover:scale-105">
                <span className="block mb-2 font-mono text-sm opacity-50">{item.placeholderId}</span>
                <span className="font-semibold text-primary">{item.title}</span>
              </div>
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-6">
                <ZoomIn size={32} className="mb-3" />
                <span className="text-xs font-bold uppercase tracking-wider mb-1 text-accent">{item.category}</span>
                <span className="text-center font-heading font-medium">{item.title}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-6"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
              onClick={() => setSelectedImage(null)}
              aria-label="Tutup"
            >
              <X size={32} />
            </button>
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="w-full max-w-5xl aspect-[16/9] bg-surface-tint rounded-xl overflow-hidden flex flex-col items-center justify-center relative"
              onClick={(e) => e.stopPropagation()} // Prevent click from bubbling to background closing modal
            >
              <div className="text-center p-6 text-text-muted/60">
                <span className="block mb-4 font-mono opacity-50">{selectedItem.placeholderId}</span>
                <span className="font-bold text-2xl text-primary mb-2 block">{selectedItem.title}</span>
                <span className="text-accent uppercase tracking-widest text-sm font-semibold">{selectedItem.category}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
