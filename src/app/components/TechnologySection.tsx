"use client";
import { motion } from 'motion/react';
import Image from 'next/image';

export function TechnologySection() {
  const layers = [
    {
      id: 'top',
      title: 'Resistencia Extrema',
      image: '/images/layer1.png',
      offset: -120,
      opacity: 1,
      delay: 0.1
    },
    {
      id: 'middle',
      title: 'Malla de Alta Densidad',
      image: '/images/layer2.png',
      offset: 0,
      opacity: 0.9,
      delay: 0.2
    },
    {
      id: 'bottom',
      title: 'Satén Líquido',
      image: '/images/layer3.png',
      offset: 120,
      opacity: 0.8,
      delay: 0.3
    }
  ];

  return (
    <section className="relative py-40 overflow-hidden bg-[#0a0a0a]">
      {/* Rayos de luz sutiles */}
      <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent rotate-[15deg]" />
      <div className="absolute top-0 right-1/3 w-[1px] h-full bg-gradient-to-b from-transparent via-emerald/10 to-transparent rotate-[-10deg]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#121212_0%,transparent_100%)]" />

      <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        {/* Lado Izquierdo: Visual 3D */}
        <div className="relative h-[600px] flex items-center justify-center perspective-[2000px]">
          <div className="relative w-full max-w-[400px] aspect-square rotate-x-[60deg] rotate-z-[-45deg] transform-style-3d">
            {layers.map((layer, index) => (
              <motion.div
                key={layer.id}
                initial={{ opacity: 0, z: layer.offset - 500 }}
                whileInView={{ opacity: layer.opacity, z: layer.offset }}
                transition={{ 
                  duration: 1.5, 
                  delay: layer.delay,
                  ease: [0.16, 1, 0.3, 1] 
                }}
                className="absolute inset-0 bg-neutral-900 rounded-2xl shadow-[0_50px_100px_rgba(0,0,0,0.5)] border border-white/10 overflow-hidden group"
                style={{
                  transform: `translateZ(${layer.offset}px)`
                }}
              >
                {/* Textura de la capa */}
                <Image 
                  src={layer.image} 
                  alt={layer.title}
                  fill
                  className="object-cover mix-blend-luminosity hover:mix-blend-normal transition-all duration-700 scale-110"
                />
                
                {/* Brillo dinámico */}
                <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-white/10 opacity-60" />
                
                {/* Highlight inferior para la capa de satén */}
                {layer.id === 'bottom' && (
                  <div className="absolute inset-0 bg-emerald/10 mix-blend-overlay" />
                )}
              </motion.div>
            ))}

            {/* Efecto de partículas/polvo flotando */}
            <div className="absolute -inset-20 pointer-events-none opacity-20">
              <div className="absolute top-0 left-0 w-2 h-2 bg-white rounded-full blur-sm animate-pulse" />
              <div className="absolute bottom-10 right-0 w-3 h-3 bg-emerald-luxury rounded-full blur-md animate-bounce" />
            </div>
          </div>
        </div>

        {/* Lado Derecho: Copy de Ingeniería */}
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-emerald-luxury text-sm font-light uppercase tracking-[0.4em] mb-4 block">Ingeniería Textil de Precisión</span>
            <h2 className="text-5xl md:text-7xl font-serif text-[#FAF9F6] mb-8 leading-[1.1]">
              Arquitectura del <span className="text-emerald-luxury italic">Cuidado</span>.
            </h2>
            
            <div className="space-y-8 border-l border-white/10 pl-8 py-4">
              <div>
                <h4 className="text-white text-lg font-medium mb-2">Protección Multicapa</h4>
                <p className="text-[#FAF9F6]/50 font-light leading-relaxed">
                  Tres estratos diseñados para aislar el cabello de la fricción, manteniendo la hidratación natural y bloqueando la estática del casco.
                </p>
              </div>
              <div>
                <h4 className="text-white text-lg font-medium mb-2">Termoregulación Dinámica</h4>
                <p className="text-[#FAF9F6]/50 font-light leading-relaxed">
                  La malla de alta densidad permite un flujo de aire constante, evitando el sobrecalentamiento sin comprometer la suavidad del satén.
                </p>
              </div>
            </div>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              className="mt-12 group flex items-center gap-4 text-emerald-luxury text-sm uppercase tracking-widest font-medium"
            >
              Explorar Materiales
              <div className="w-12 h-[1px] bg-emerald-luxury group-hover:w-20 transition-all duration-500" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
