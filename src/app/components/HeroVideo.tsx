'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import img3 from '../../imports/img3.png';

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [currentMedia, setCurrentMedia] = useState<'video' | 'image'>('video');
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 } // Se activa cuando al menos el 10% del banner es visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (currentMedia === 'video' && videoRef.current) {
      const video = videoRef.current;
      
      // Configuración de lujo: silenciado y velocidad cinematográfica
      video.defaultMuted = true;
      video.muted = true;
      video.playbackRate = 0.85;

      if (isVisible) {
        video.play().catch(error => {
          console.warn("Autoplay was prevented by browser", error);
        });
      } else {
        video.pause();
      }
    }
  }, [isVisible, currentMedia]);

  useEffect(() => {
    // Si estamos en la imagen, contamos 4 segundos y volvemos al video
    if (currentMedia === 'image') {
      const timer = setTimeout(() => {
        setCurrentMedia('video');
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [currentMedia]);

  const handleVideoEnd = () => {
    setCurrentMedia('image');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        delayChildren: 0.5,
        staggerChildren: 0.3
      } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section 
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-carbono flex items-center justify-center"
    >
      
      {/* Background Media Carousel */}
      <AnimatePresence initial={false}>
        {currentMedia === 'video' && (
          <motion.video
            key="video"
            ref={videoRef}
            autoPlay
            muted
            playsInline
            onEnded={handleVideoEnd} // Evento clave: cuando el video acaba
            initial={{ x: "100%", opacity: 0.5 }} // Entra desde la derecha
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0.5 }} // Sale hacia la derecha
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0 w-full h-full object-cover z-0"
          >
            <source src="/videos/hero-satinali.webm" type="video/webm" />
            <source src="/videos/hero-satinali.mp4" type="video/mp4" />
          </motion.video>
        )}

        {currentMedia === 'image' && (
          <motion.img
            key="image"
            src={img3.src}
            alt="Satinali Elegance"
            initial={{ x: "-100%", opacity: 0.5 }} // Entra desde la izquierda
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "-100%", opacity: 0.5 }} // Sale hacia la izquierda
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0 w-full h-full object-cover z-0"
          />
        )}
      </AnimatePresence>

      {/* Capa de Máscara (Overlay) */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/70 via-transparent to-black/90 pointer-events-none" />

      {/* Contenido en Capas (Z-Index) */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center px-4 md:px-8 w-full max-w-[1800px] mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Título */}
          <motion.h1 
            variants={itemVariants as any}
            className="font-display text-champagne text-5xl sm:text-7xl md:text-9xl lg:text-[11rem] leading-none tracking-[0.2em] md:tracking-[0.25em] ml-[0.2em] mb-4 md:mb-6 uppercase"
          >
            Satinali
          </motion.h1>

          {/* Subtítulo */}
          <motion.h2
            variants={itemVariants as any}
            className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl font-light tracking-[0.2em] md:tracking-[0.4em] mb-12 md:mb-16 ml-[0.2em] uppercase"
          >
            El Fin Del Frizz
          </motion.h2>

          {/* CTA */}
          <motion.div variants={itemVariants as any}>
            <button className="group relative overflow-hidden rounded-full bg-black/20 px-8 py-4 md:px-12 md:py-5 backdrop-blur-sm border border-white/10 transition-all duration-300 hover:bg-white/10 hover:border-champagne/40">
              <span className="relative z-10 text-white uppercase tracking-[0.15em] md:tracking-[0.2em] text-xs md:text-sm font-medium flex items-center gap-3">
                Explorar Colección
                <span className="group-hover:translate-x-2 transition-transform duration-500 ease-out">→</span>
              </span>
              
              {/* Efecto de brillo (Shine effect) */}
              <div className="absolute top-0 -left-[100%] h-full w-[50%] skew-x-[-25deg] bg-gradient-to-r from-transparent via-white/10 to-transparent transition-all duration-1000 ease-out group-hover:left-[200%]" />
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
