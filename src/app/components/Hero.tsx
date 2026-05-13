'use client';

import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.2,
        delayChildren: 0.3
      } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-carbono">
      {/* Background image with dramatic overlay */}
      <motion.div 
        initial={{ scale: 1.05, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <ImageWithFallback
          src="/src/imports/Gemini_Generated_Image_nswweonswweonsww.png"
          alt="Satinali Balaclava"
          className="w-full h-full object-cover opacity-60 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-carbono via-carbono/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-carbono/80 via-transparent to-transparent" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1800px] mx-auto px-6 sm:px-8 md:px-16 lg:px-24 pt-32 pb-24 md:py-40 flex flex-col justify-end min-h-screen">
        <motion.div 
          className="max-w-5xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants as any} className="mb-6 md:mb-10 flex items-center gap-4">
            <div className="h-[1px] w-12 bg-champagne"></div>
            <span className="text-champagne text-xs sm:text-sm md:text-base uppercase tracking-[0.3em] font-medium">
              Ingeniería textil de lujo
            </span>
          </motion.div>

          <motion.h1 
            variants={itemVariants as any}
            className="font-display text-5xl sm:text-7xl md:text-[8rem] lg:text-[10rem] leading-[0.85] tracking-tighter mb-8 md:mb-12"
          >
            <span className="block text-white">SATINALI.</span>
            <span className="block text-emerald">EL FIN</span>
            <span className="block text-emerald">DEL FRIZZ.</span>
          </motion.h1>

          <motion.p 
            variants={itemVariants as any}
            className="text-lg sm:text-xl md:text-2xl text-gray-300 max-w-xl md:max-w-2xl mb-12 md:mb-16 leading-relaxed font-light"
          >
            Protege tu cabello bajo el casco con nuestra balaclava de forro de satín. Diseño minimalista, rendimiento máximo.
          </motion.p>

          <motion.div variants={itemVariants as any}>
            <button className="px-8 py-4 md:px-12 md:py-5 bg-emerald text-white hover:bg-emerald/90 transition-all duration-500 uppercase tracking-[0.2em] text-xs md:text-sm group relative overflow-hidden">
              <div className="absolute inset-0 bg-champagne/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
              <span className="relative flex items-center gap-4">
                Comprar Colección
                <span className="group-hover:translate-x-2 transition-transform duration-500">→</span>
              </span>
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 md:bottom-12 right-6 md:right-16 z-10 hidden sm:flex"
      >
        <div className="flex flex-col items-center gap-4 text-champagne/60">
          <span className="text-[10px] uppercase tracking-[0.3em] rotate-90 origin-center translate-y-4">Scroll</span>
          <div className="w-[1px] h-16 bg-champagne/30 relative overflow-hidden mt-6">
            <motion.div 
              animate={{ y: ["-100%", "100%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 left-0 w-full h-full bg-champagne"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
