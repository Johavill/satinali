"use client";
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'María González',
    role: 'Rider urbana',
    content: 'Increíble. Mi cabello se mantiene perfecto incluso después de 2 horas de ruta. El satén es súper suave.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1762522916979-5c80f3f5b0cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBmYXNoaW9uJTIwbW9kZWwlMjBwZXJmZWN0JTIwaGFpcnxlbnwxfHx8fDE3Nzg2MTAyNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 2,
    name: 'Ana Martínez',
    role: 'Motociclista profesional',
    content: 'La mejor inversión para cualquier mujer que ama su moto y su cabello. Ya no sufro de frizz.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1760551733861-4bca371a263d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjBmYXNoaW9uJTIwbW9kZWwlMjBwZXJmZWN0JTIwaGFpcnxlbnwxfHx8fDE3Nzg2MTAyNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 3,
    name: 'Carmen Silva',
    role: 'Delivery rider',
    content: 'Uso Satinali todos los días en mi trabajo. Es resistente, cómodo y mi pelo se ve increíble siempre.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1769305171851-897e01aa095c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxsdXh1cnklMjBmYXNoaW9uJTIwbW9kZWwlMjBwZXJmZWN0JTIwaGFpcnxlbnwxfHx8fDE3Nzg2MTAyNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

export function LifestyleSection() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-gradient-to-b from-black via-secondary/50 to-black">
      {/* Hero image */}
      <div className="relative h-[70vh] overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1651158600074-27309fd0d793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMG1vdG9yY3ljbGUlMjBoZWxtZXQlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc4NjEwMjcyfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Lifestyle"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald/20 via-transparent to-transparent" />

        {/* Overlay text */}
        <div className="absolute inset-0 flex items-center justify-center text-center px-6">
          <div className="max-w-3xl">
            <h2 className="font-display text-5xl md:text-7xl text-white mb-6 leading-tight">
              Más que protección.<br />
              <span className="text-emerald">Es tu sello de estilo.</span>
            </h2>
            <p className="text-xl text-gray-300">
              Únete a miles de riders que ya protegen su cabello con Satinali.
            </p>
          </div>
        </div>
      </div>

      {/* Reviews carousel */}
      <div className="py-24 px-6 md:px-12">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h3 className="font-display text-3xl md:text-4xl text-white">
              Lo que dicen nuestras riders
            </h3>
            <div className="flex gap-2">
              <button className="w-12 h-12 rounded-full bg-white/5 border border-white/10 hover:bg-emerald/20 hover:border-emerald/30 transition-all flex items-center justify-center">
                <ChevronLeft className="w-5 h-5 text-white" />
              </button>
              <button className="w-12 h-12 rounded-full bg-white/5 border border-white/10 hover:bg-emerald/20 hover:border-emerald/30 transition-all flex items-center justify-center">
                <ChevronRight className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* Review cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="rounded-2xl bg-white/[0.02] backdrop-blur-xl border border-white/10 p-8 hover:border-emerald/30 transition-all duration-500 group"
              >
                <div className="flex items-center gap-1 mb-6">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-champagne text-champagne"
                    />
                  ))}
                </div>
                <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                  "{review.content}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-secondary">
                    <ImageWithFallback
                      src={review.image}
                      alt={review.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-white font-display">{review.name}</div>
                    <div className="text-sm text-gray-500">{review.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
