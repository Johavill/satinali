"use client";
import { ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

export function Header() {
  const menuItems = [
    { name: 'Colección', href: '#coleccion' },
    { name: 'Innovación', href: '#innovacion' },
    { name: 'Experiencias', href: '#experiencias' },
  ];

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-[1200px]"
    >
      <div className="bg-black/20 backdrop-blur-md border border-white/10 rounded-full px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex-1">
          <h1 className="font-serif text-2xl font-bold tracking-tighter text-[#FAF9F6] cursor-pointer hover:text-emerald-luxury transition-colors duration-300">
            SATINALI
          </h1>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-12">
          {menuItems.map((item) => (
            <a 
              key={item.name}
              href={item.href}
              className="text-[10px] font-light uppercase tracking-[0.3em] text-[#FAF9F6]/70 hover:text-[#FAF9F6] hover:scale-105 transition-all duration-300"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Icons */}
        <div className="flex-1 flex justify-end items-center gap-6">
          <button className="text-[#FAF9F6]/80 hover:text-emerald-luxury transition-colors duration-300" aria-label="Carrito">
            <ShoppingBag strokeWidth={1.2} className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
