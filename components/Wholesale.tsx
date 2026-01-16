import { Package, Percent, Truck, HeadphonesIcon } from "lucide-react";

const benefits = [
  {
    icon: Percent,
    title: "Descuentos por Volumen",
    description: "Precios especiales a partir de 6 unidades",
  },
  {
    icon: Package,
    title: "Variedad de Productos",
    description: "Amplio catálogo de marcas disponibles",
  },
  {
    icon: Truck,
    title: "Envío Prioritario",
    description: "Despacho rápido para mayoristas",
  },
  {
    icon: HeadphonesIcon,
    title: "Atención Personalizada",
    description: "Asesoría dedicada para tu negocio",
  },
];

export default function Wholesale() {
  return (
    <section
      id="mayoristas"
      className="relative py-24 overflow-hidden"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-deep via-dark to-dark-deep" />

      {/* Gold Accent Lines */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="relative z-10 container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <span className="inline-block px-4 py-2 bg-gold/20 text-gold text-sm font-medium rounded-full mb-6">
              Ventas al Mayor
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-6">
              ¿Compras al{" "}
              <span className="text-gradient-gold">Mayor?</span>
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Únete a nuestra red de distribuidores y accede a precios
              exclusivos. Ofrecemos condiciones especiales para revendedores,
              tiendas y emprendedores.
            </p>

            <a
              href="https://wa.me/584121234567?text=Hola!%20Me%20interesa%20información%20sobre%20compras%20al%20mayor"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold inline-block text-lg"
            >
              Solicitar Catálogo Mayorista
            </a>
          </div>

          {/* Benefits Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:border-gold/30 transition-colors duration-300"
              >
                <div className="w-12 h-12 bg-gold/20 rounded-xl flex items-center justify-center mb-4">
                  <benefit.icon size={24} className="text-gold" />
                </div>
                <h3 className="font-serif font-semibold text-lg text-white mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-400 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
