"use client";

import Image from "next/image";
import { ShoppingCart, Check } from "lucide-react";
import { Product, useCart } from "@/context/CartContext";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="product-card group bg-white rounded-2xl overflow-hidden shadow-lg">
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={product.image}
          alt={`${product.brand} ${product.name}`}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* Original Badge */}
        <div className="absolute top-4 left-4 px-3 py-1 bg-gold text-dark text-xs font-bold rounded-full">
          Original
        </div>

        {/* Category Badge */}
        <div className="absolute top-4 right-4 px-3 py-1 bg-dark/80 text-white text-xs rounded-full capitalize">
          {product.category}
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Quick Add Button */}
        <button
          onClick={handleAddToCart}
          disabled={added}
          className={`absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
            added
              ? "bg-green-500 text-white"
              : "bg-white text-dark hover:bg-gold"
          } opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0`}
        >
          {added ? (
            <>
              <Check size={18} />
              <span>Agregado</span>
            </>
          ) : (
            <>
              <ShoppingCart size={18} />
              <span>Agregar</span>
            </>
          )}
        </button>
      </div>

      {/* Product Info */}
      <div className="p-5">
        <p className="text-gold text-sm font-medium">{product.brand}</p>
        <h3 className="font-serif text-xl font-semibold text-dark mt-1">
          {product.name}
        </h3>
        <p className="text-gray-500 text-sm mt-1">{product.description}</p>

        <div className="flex items-center justify-between mt-4">
          <span className="text-2xl font-bold text-dark">${product.price}</span>
          <button
            onClick={handleAddToCart}
            disabled={added}
            className={`p-3 rounded-full transition-colors ${
              added
                ? "bg-green-500 text-white"
                : "bg-cream text-dark hover:bg-gold"
            }`}
            aria-label="Agregar al carrito"
          >
            {added ? <Check size={20} /> : <ShoppingCart size={20} />}
          </button>
        </div>
      </div>
    </div>
  );
}
