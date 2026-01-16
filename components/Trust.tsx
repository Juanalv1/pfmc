import { Instagram, Users, Calendar, Star } from "lucide-react";

const stats = [
  {
    icon: Instagram,
    value: "105K+",
    label: "Seguidores en Instagram",
    description: "Una comunidad que confía en nosotros",
  },
  {
    icon: Calendar,
    value: "23",
    label: "Años de Experiencia",
    description: "Desde el año 2001 en el mercado",
  },
  {
    icon: Users,
    value: "5000+",
    label: "Clientes Satisfechos",
    description: "Miles de clientes felices",
  },
  {
    icon: Star,
    value: "4.9",
    label: "Calificación Promedio",
    description: "Excelencia en cada venta",
  },
];

export default function Trust() {
  return (
    <section className="py-20 bg-cream">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-dark mb-4">
            Confía en Nosotros
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Nuestra trayectoria y la satisfacción de nuestros clientes nos respaldan.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-gold to-gold-dark rounded-full flex items-center justify-center">
                <stat.icon size={28} className="text-dark" />
              </div>
              <div className="text-4xl font-serif font-bold text-gradient-gold mb-2">
                {stat.value}
              </div>
              <h3 className="font-semibold text-dark mb-2">{stat.label}</h3>
              <p className="text-gray-500 text-sm">{stat.description}</p>
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">
            Síguenos en Instagram para ver las últimas novedades
          </p>
          <a
            href="https://instagram.com/perfumesmacedon"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold rounded-full hover:opacity-90 transition-opacity"
          >
            <Instagram size={20} />
            @perfumesmacedon
          </a>
        </div>
      </div>
    </section>
  );
}
