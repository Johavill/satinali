"use client";
import { motion } from 'motion/react';
import Image from 'next/image';
import { ShoppingBag } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  variant: string;
  price: string;
  image: string;
  badge: string;
}

const products: Product[] = [
  { id: '1', name: 'Satinali', variant: 'Matte Black / Emerald', price: '$129', image: '/images/products/emerald.png', badge: 'PRO-TECH' },
  { id: '2', name: 'Satinali', variant: 'Carbon Gray / Silver', price: '$119', image: '/images/products/silver.png', badge: 'SILK-TECH INTERIOR' },
  { id: '3', name: 'Satinali', variant: 'Midnight Blue / Cobalt', price: '$119', image: '/images/products/cobalt.png', badge: 'LIMITED EDITION' },
  { id: '4', name: 'Satinali', variant: 'Deep Burgundy / Rose Gold', price: '$139', image: '/images/products/rosegold.png', badge: 'SIGNATURE SERIES' },
  { id: '5', name: 'Satinali', variant: 'Arctic White / Pearl', price: '$129', image: '/images/products/pearl.png', badge: 'PRO-TECH' },
  { id: '6', name: 'Satinali', variant: 'Urban Camo / Black', price: '$149', image: '/images/products/camo.png', badge: 'LIMITED EDITION' },
  { id: '7', name: 'Satinali', variant: 'Carbon Edition / Lime', price: '$159', image: '/images/products/lime.png', badge: 'RACE SPEC' },
  { id: '8', name: 'Satinali', variant: 'Signature / Champagne', price: '$169', image: '/images/products/signature.png', badge: 'ELITE SERIES' },
];

export function ProductCarousel() {
  return (
    <section id="coleccion" className="py-40 bg-[#0a0a0a] px-6">
      <div className="max-w-[1600px] mx-auto">
        
        {/* Header de Colección */}
        <div className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-8xl font-serif text-[#FAF9F6] mb-8 leading-tight">
              Diseñado para<br />el <span className="italic text-emerald-luxury">rendimiento</span>.
            </h2>
            <div className="max-w-xl border-l border-emerald-luxury pl-8 py-2">
              <p className="text-xl text-[#FAF9F6]/60 font-light leading-relaxed">
                Más que protección. Es tu sello de estilo. Únete a miles de riders que ya protegen su cabello con Satinali.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="group cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/5] bg-neutral-900 rounded-2xl overflow-hidden mb-6 border border-white/5 transition-all duration-500 group-hover:border-emerald-luxury/30">
                {/* Technical Badge */}
                <div className="absolute top-6 right-6 z-20">
                  <span className="text-[9px] font-bold tracking-[0.2em] text-[#FAF9F6]/40 uppercase caps-lock bg-black/40 backdrop-blur-sm px-3 py-1 rounded-sm">
                    {product.badge}
                  </span>
                </div>

                <Image 
                  src={product.image} 
                  alt={product.variant}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />

                {/* Hover Action Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center p-8">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-[#FAF9F6] text-black py-4 rounded-full text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-3 shadow-2xl translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Añadir a la bolsa
                  </motion.button>
                </div>
              </div>

              {/* Info Area */}
              <div className="space-y-1">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-xs uppercase tracking-[0.3em] text-[#FAF9F6]/30 font-light">{product.name}</h3>
                  <span className="text-sm font-medium text-emerald-luxury">{product.price}</span>
                </div>
                <h4 className="text-lg font-serif text-[#FAF9F6] group-hover:text-emerald-luxury transition-colors duration-300">
                  {product.variant}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
