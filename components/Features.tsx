import {
  BadgeCheck,
  Truck,
  Store,
  Clock,
  Users,
} from "lucide-react";

const features = [
  {
    icon: BadgeCheck,
    title: "100% Originales",
    description: "Garantizamos la autenticidad de todas nuestras fragancias",
  },
  {
    icon: Truck,
    title: "Envíos Nacionales",
    description: "Llegamos a cualquier parte del país de forma segura",
  },
  {
    icon: Users,
    title: "Mayor y Detal",
    description: "Precios especiales para compras al por mayor",
  },
  {
    icon: Clock,
    title: "23 Años de Experiencia",
    description: "Más de dos décadas en el mundo de las fragancias",
  },
  {
    icon: Store,
    title: "Tienda Física",
    description: "Visítanos y prueba las fragancias antes de comprar",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-dark mb-4">
            ¿Por qué elegirnos?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Tu satisfacción es nuestra prioridad. Descubre las ventajas de
            comprar en Perfumes Macedon.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group text-center p-6 rounded-2xl bg-cream hover:bg-dark transition-colors duration-300"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-gold/10 group-hover:bg-gold rounded-full flex items-center justify-center transition-colors duration-300">
                <feature.icon
                  size={28}
                  className="text-gold group-hover:text-dark transition-colors duration-300"
                />
              </div>
              <h3 className="font-serif font-semibold text-lg text-dark group-hover:text-white mb-2 transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-gray-600 group-hover:text-gray-300 text-sm transition-colors duration-300">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
