"use client";

import { useState } from "react";
import {
  MessageCircle,
  Instagram,
  MapPin,
  Phone,
  Mail,
  Send,
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hola! Mi nombre es ${formData.name}.\n\n${formData.message}\n\nMi correo: ${formData.email}`;
    window.open(
      `https://wa.me/584121234567?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <section id="contacto" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-dark mb-4">
            Contáctanos
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Estamos aquí para ayudarte. Escríbenos y te responderemos a la brevedad.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-2xl font-semibold text-dark mb-8">
              Información de Contacto
            </h3>

            <div className="space-y-6 mb-10">
              <a
                href="https://wa.me/584121234567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors"
              >
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <MessageCircle size={24} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-dark">WhatsApp</p>
                  <p className="text-gray-600">+58 412 123 4567</p>
                </div>
              </a>

              <a
                href="https://instagram.com/perfumesmacedon"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-pink-50 rounded-xl hover:bg-pink-100 transition-colors"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-500 rounded-full flex items-center justify-center">
                  <Instagram size={24} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-dark">Instagram</p>
                  <p className="text-gray-600">@perfumesmacedon</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 bg-cream rounded-xl">
                <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                  <MapPin size={24} className="text-dark" />
                </div>
                <div>
                  <p className="font-semibold text-dark">Tienda Física</p>
                  <p className="text-gray-600">
                    Centro Comercial Ejemplo, Local 123
                    <br />
                    Valencia, Venezuela
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-cream rounded-xl">
                <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                  <Phone size={24} className="text-dark" />
                </div>
                <div>
                  <p className="font-semibold text-dark">Teléfono</p>
                  <p className="text-gray-600">+58 412 123 4567</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-cream rounded-xl">
                <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                  <Mail size={24} className="text-dark" />
                </div>
                <div>
                  <p className="font-semibold text-dark">Email</p>
                  <p className="text-gray-600">info@perfumesmacedon.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-cream p-8 rounded-2xl">
            <h3 className="font-serif text-2xl font-semibold text-dark mb-6">
              Envíanos un mensaje
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-dark mb-2"
                >
                  Nombre
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-gold transition-colors"
                  placeholder="Tu nombre"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-dark mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-gold transition-colors"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-dark mb-2"
                >
                  Mensaje
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-gold transition-colors resize-none"
                  placeholder="¿En qué podemos ayudarte?"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 btn-gold py-4"
              >
                <Send size={18} />
                Enviar por WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
