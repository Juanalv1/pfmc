"use client";

import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1541643600914-78b084683601?w=1920&h=1080&fit=crop')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/20 border border-gold/30 rounded-full mb-8">
          <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
          <span className="text-gold font-medium text-sm">100% Originales</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight">
          Perfumes Originales
          <br />
          <span className="text-gradient-gold">de Diseñador</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-10">
          23 años de experiencia en fragancias premium.
          <br className="hidden sm:block" />
          Perfumes de diseñador y árabes al mejor precio.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#catalogo" className="btn-gold px-8 py-4 text-lg">
            Ver Catálogo
          </a>
          <a
            href="#mayoristas"
            className="btn-dark px-8 py-4 text-lg border border-white/20"
          >
            Comprar al Mayor
          </a>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-16">
          <div className="flex items-center gap-2 text-white/80">
            <span className="text-gold font-bold text-2xl">105K+</span>
            <span className="text-sm">Seguidores</span>
          </div>
          <div className="w-px h-8 bg-white/20 hidden sm:block" />
          <div className="flex items-center gap-2 text-white/80">
            <span className="text-gold font-bold text-2xl">23</span>
            <span className="text-sm">Años de Experiencia</span>
          </div>
          <div className="w-px h-8 bg-white/20 hidden sm:block" />
          <div className="flex items-center gap-2 text-white/80">
            <span className="text-gold font-bold text-2xl">1000+</span>
            <span className="text-sm">Clientes Satisfechos</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#features"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-gold transition-colors animate-bounce"
        aria-label="Scroll hacia abajo"
      >
        <ChevronDown size={32} />
      </a>
    </section>
  );
}
