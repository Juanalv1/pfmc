"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";
import { products } from "@/data/products";

type CategoryFilter = "todos" | "hombre" | "mujer";

export default function Products() {
  const [filter, setFilter] = useState<CategoryFilter>("todos");

  const filteredProducts =
    filter === "todos"
      ? products
      : products.filter((product) => product.category === filter);

  return (
    <section id="catalogo" className="py-20 bg-cream">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-dark mb-4">
            Nuestro Catálogo
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Descubre nuestra selección de fragancias premium de las mejores
            marcas del mundo.
          </p>

          {/* Filter Buttons */}
          <div className="inline-flex items-center gap-2 p-1 bg-white rounded-full shadow-sm">
            {(["todos", "hombre", "mujer"] as CategoryFilter[]).map(
              (category) => (
                <button
                  key={category}
                  onClick={() => setFilter(category)}
                  className={`px-6 py-2 rounded-full font-medium transition-all duration-300 capitalize ${
                    filter === category
                      ? "bg-gold text-dark"
                      : "text-gray-600 hover:text-dark"
                  }`}
                >
                  {category}
                </button>
              )
            )}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            ¿No encuentras lo que buscas? Contáctanos para más opciones.
          </p>
          <a
            href="https://wa.me/584121234567?text=Hola!%20Quisiera%20saber%20si%20tienen%20disponible%20un%20perfume%20específico"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-dark inline-block"
          >
            Consultar Disponibilidad
          </a>
        </div>
      </div>
    </section>
  );
}
