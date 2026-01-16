const brands = [
  "Carolina Herrera",
  "Versace",
  "Tommy Hilfiger",
  "Paco Rabanne",
  "Dior",
  "Hugo Boss",
  "Chanel",
  "Lancome",
];

export default function Brands() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-dark mb-4">
            Marcas Destacadas
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Trabajamos con las marcas más reconocidas del mundo de la perfumería.
          </p>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6">
          {brands.map((brand, index) => (
            <div
              key={index}
              className="group flex items-center justify-center h-24 bg-cream rounded-xl hover:bg-dark transition-colors duration-300"
            >
              <span className="font-serif text-lg font-semibold text-dark group-hover:text-gold transition-colors duration-300 text-center px-2">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
