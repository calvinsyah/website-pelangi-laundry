"use client";

import React, { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export function FloatingWhatsApp() {
  const [hasClicked, setHasClicked] = useState(false);

  // Set clicked state if returning in same session
  useEffect(() => {
    if (typeof window !== "undefined") {
      const clicked = sessionStorage.getItem("wa_clicked");
      if (clicked) setHasClicked(true);
    }
  }, []);

  const handleClick = () => {
    setHasClicked(true);
    sessionStorage.setItem("wa_clicked", "true");
  };

  const waNumber = "628123488664"; // Default from PRD, can be updated based on client answer
  const defaultMessage = encodeURIComponent("Halo Pelangi Laundry, saya ingin berdiskusi mengenai layanan laundry untuk institusi saya.");
  const waUrl = `https://wa.me/${waNumber}?text=${defaultMessage}`;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Link href={waUrl} target="_blank" rel="noopener noreferrer" onClick={handleClick}>
        <div className="relative flex h-16 w-16 items-center justify-center">
          {!hasClicked && (
            <motion.div
              className="absolute inset-0 rounded-full bg-whatsapp opacity-40"
              animate={{
                scale: [1, 1.5],
                opacity: [0.4, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          )}
          <motion.div
            className="relative flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <MessageCircle size={28} />
          </motion.div>
        </div>
      </Link>
    </div>
  );
}
