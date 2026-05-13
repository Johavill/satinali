"use client";
import { ArrowRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/5">
      {/* Newsletter */}
      <div className="py-24 px-6 md:px-12 border-b border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="font-display text-4xl md:text-6xl text-white mb-6">
            Únete a la<br />revolución Satinali
          </h3>
          <p className="text-gray-400 text-lg mb-8">
            Sé la primera en conocer nuevos lanzamientos y ofertas exclusivas.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="tu@email.com"
              className="flex-1 px-6 py-4 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-600 focus:outline-none focus:border-emerald/50 transition-colors"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-emerald text-white rounded-lg hover:bg-emerald/90 transition-all flex items-center justify-center gap-2 group"
            >
              <span className="uppercase tracking-wider text-sm">Suscribirse</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>
      </div>

      {/* Links */}
      <div className="py-16 px-6 md:px-12">
        <div className="max-w-[1600px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
          <div>
            <h4 className="text-white uppercase tracking-wider text-sm mb-6">Productos</h4>
            <ul className="space-y-3 text-gray-500 text-sm">
              <li><a href="#products" className="hover:text-white transition-colors">Colección 2026</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Ediciones limitadas</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Accesorios</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white uppercase tracking-wider text-sm mb-6">Soporte</h4>
            <ul className="space-y-3 text-gray-500 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Guía de tallas</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cuidado y lavado</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Devoluciones</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white uppercase tracking-wider text-sm mb-6">Compañía</h4>
            <ul className="space-y-3 text-gray-500 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Sobre nosotros</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sostenibilidad</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white uppercase tracking-wider text-sm mb-6">Conecta</h4>
            <ul className="space-y-3 text-gray-500 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-white transition-colors">TikTok</a></li>
              <li><a href="#" className="hover:text-white transition-colors">YouTube</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="py-8 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="font-display text-2xl text-emerald">SATINALI</div>
          <div className="text-gray-600 text-sm">
            &copy; 2026 Satinali. Todos los derechos reservados.
          </div>
        </div>
      </div>
    </footer>
  );
}
