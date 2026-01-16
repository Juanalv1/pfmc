import Link from "next/link";
import { Instagram, MessageCircle, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-deep text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-gold to-gold-dark rounded-full flex items-center justify-center">
                <span className="text-dark-deep font-serif font-bold text-2xl">M</span>
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold">Perfumes Macedon</h3>
                <p className="text-gold text-sm">Originales desde 2001</p>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              23 años de experiencia en fragancias premium.
              Perfumes 100% originales de diseñador y árabes.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-gold">Enlaces Rápidos</h4>
            <ul className="space-y-3">
              <li>
                <a href="#inicio" className="text-gray-400 hover:text-white transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#catalogo" className="text-gray-400 hover:text-white transition-colors">
                  Catálogo
                </a>
              </li>
              <li>
                <a href="#mayoristas" className="text-gray-400 hover:text-white transition-colors">
                  Mayoristas
                </a>
              </li>
              <li>
                <a href="#contacto" className="text-gray-400 hover:text-white transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-gold">Contacto</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-gold shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">
                  Centro Comercial Ejemplo, Local 123<br />
                  Valencia, Venezuela
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-gold shrink-0" />
                <span className="text-gray-400 text-sm">+58 412 123 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-gold shrink-0" />
                <span className="text-gray-400 text-sm">info@perfumesmacedon.com</span>
              </li>
            </ul>
          </div>

          {/* Social & Payment */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-gold">Síguenos</h4>
            <div className="flex gap-4 mb-8">
              <a
                href="https://instagram.com/perfumesmacedon"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-500 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://wa.me/584121234567"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
                aria-label="WhatsApp"
              >
                <MessageCircle size={20} />
              </a>
            </div>

            <h4 className="font-serif text-lg font-semibold mb-4 text-gold">Métodos de Pago</h4>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-white/10 rounded text-xs text-gray-300">
                Efectivo
              </span>
              <span className="px-3 py-1 bg-white/10 rounded text-xs text-gray-300">
                Transferencia
              </span>
              <span className="px-3 py-1 bg-white/10 rounded text-xs text-gray-300">
                Pago Móvil
              </span>
              <span className="px-3 py-1 bg-white/10 rounded text-xs text-gray-300">
                Zelle
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center sm:text-left">
            © {currentYear} Perfumes Macedon. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-gray-500 hover:text-white transition-colors">
              Política de Privacidad
            </a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">
              Términos y Condiciones
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
