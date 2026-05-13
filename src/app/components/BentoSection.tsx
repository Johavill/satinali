"use client";
import { motion } from 'motion/react';
import Image from 'next/image';
import { Shield, Zap, Sparkles } from 'lucide-react';

export function BentoSection() {
  return (
    <section className="py-40 px-6 bg-[#0a0a0a] overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-24"
        >
          <span className="text-emerald-luxury text-sm font-light uppercase tracking-[0.4em] mb-4 block">Evidencia Científica</span>
          <h2 className="text-5xl md:text-7xl font-serif text-[#FAF9F6] mb-6">El Impacto del <span className="italic text-emerald-luxury">Satín</span>.</h2>
          <p className="text-[#FAF9F6]/50 font-light max-w-2xl mx-auto text-lg">
            Análisis macroscópico de la fibra capilar bajo condiciones extremas de uso de casco.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Split-Screen Comparison Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="lg:col-span-8 relative group rounded-3xl overflow-hidden bg-neutral-900 border border-white/5 h-[500px] lg:h-[700px]"
          >
            <Image 
              src="/images/comparison.png" 
              alt="Comparativa Fricción vs Satín"
              fill
              className="object-cover"
            />
            
            {/* Labels */}
            <div className="absolute top-8 left-8 z-20">
              <span className="px-4 py-1.5 rounded-full bg-red-500/20 backdrop-blur-md border border-red-500/30 text-red-400 text-[10px] uppercase tracking-widest font-bold">
                Fricción / Daño
              </span>
            </div>
            <div className="absolute top-8 right-8 z-20">
              <span className="px-4 py-1.5 rounded-full bg-emerald-luxury/20 backdrop-blur-md border border-emerald-luxury/30 text-emerald-luxury text-[10px] uppercase tracking-widest font-bold">
                Solución Satinali
              </span>
            </div>

            {/* Overlay Gradient for Text */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="absolute bottom-10 left-10 right-10 translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-700">
              <p className="text-[#FAF9F6] text-xl font-serif italic max-w-lg">
                "La suavidad del satén no es un lujo, es una barrera tecnológica contra el desgaste de la cutícula."
              </p>
            </div>
          </motion.div>

          {/* Side Info Card 1: Protection */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="lg:col-span-4 rounded-3xl bg-neutral-900/50 border border-white/5 p-10 flex flex-col justify-center gap-8 relative overflow-hidden"
          >
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-luxury/10 rounded-full blur-[80px]" />
            
            <div className="space-y-2">
              <Shield className="text-emerald-luxury w-8 h-8 stroke-[1px]" />
              <h3 className="text-2xl font-serif text-[#FAF9F6]">Escudo Térmico</h3>
              <p className="text-[#FAF9F6]/40 font-light leading-relaxed text-sm">
                Reduce el calor acumulado entre el cuero cabelludo y el casco en un 32%.
              </p>
            </div>

            <div className="space-y-2">
              <Zap className="text-emerald-luxury w-8 h-8 stroke-[1px]" />
              <h3 className="text-2xl font-serif text-[#FAF9F6]">Zero Estática</h3>
              <p className="text-[#FAF9F6]/40 font-light leading-relaxed text-sm">
                Neutraliza la carga eléctrica generada por el movimiento del casco.
              </p>
            </div>

            <div className="space-y-2">
              <Sparkles className="text-emerald-luxury w-8 h-8 stroke-[1px]" />
              <h3 className="text-2xl font-serif text-[#FAF9F6]">Retención de Brillo</h3>
              <p className="text-[#FAF9F6]/40 font-light leading-relaxed text-sm">
                Preserva los aceites naturales del cabello evitando la sequedad.
              </p>
            </div>
          </motion.div>

          {/* Stats Row */}
          <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
            {[
              { label: 'Reducción de Frizz', val: '87%' },
              { label: 'Brillo Natural Preservado', val: '94%' },
              { label: 'Protección Cuticular', val: '100%' }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-neutral-950 border border-white/5 rounded-2xl p-8 text-center group hover:border-emerald-luxury/30 transition-colors"
              >
                <div className="text-4xl font-serif text-emerald-luxury mb-2 group-hover:scale-110 transition-transform">{stat.val}</div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-[#FAF9F6]/30 font-light">{stat.label}</div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
