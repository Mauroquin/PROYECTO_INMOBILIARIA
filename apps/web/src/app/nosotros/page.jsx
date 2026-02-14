"use client";

import { Building2, Users, Award, Target, Heart, Shield } from "lucide-react";

export default function NosotrosPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Building2 className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">
              NorteValle <span className="text-blue-600">Inmobiliaria</span>
            </span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            <a
              href="/"
              className="text-gray-600 hover:text-blue-600 font-medium"
            >
              Inicio
            </a>
            <a
              href="/propiedades"
              className="text-gray-600 hover:text-blue-600 font-medium"
            >
              Propiedades
            </a>
            <a href="/nosotros" className="text-blue-600 font-medium">
              Nosotros
            </a>
            <a
              href="/contacto"
              className="text-gray-600 hover:text-blue-600 font-medium"
            >
              Contacto
            </a>
          </div>
          <a
            href="/publicar"
            className="bg-blue-600 text-white px-5 py-2.5 rounded-full font-medium hover:bg-blue-700 transition-all shadow-md"
          >
            Publicar Propiedad
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=2000"
            alt="About us background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative z-10 max-w-4xl w-full px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
            Sobre <span className="text-blue-400">Nosotros</span>
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Conectando sueños con realidades en el Norte del Valle del Cauca
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
            <div className="flex items-center mb-6">
              <div className="bg-blue-100 p-3 rounded-xl mr-4">
                <Target className="h-8 w-8 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                Nuestra Misión
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Facilitar el acceso a propiedades en el Norte del Valle del Cauca
              mediante una plataforma digital moderna, eficiente y confiable que
              conecte propietarios con compradores y arrendatarios, brindando
              transparencia, seguridad y un servicio personalizado que supere
              las expectativas de nuestros clientes.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
            <div className="flex items-center mb-6">
              <div className="bg-blue-100 p-3 rounded-xl mr-4">
                <Award className="h-8 w-8 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                Nuestra Visión
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Ser la plataforma inmobiliaria líder en el Norte del Valle del
              Cauca, reconocida por nuestra innovación tecnológica, compromiso
              con la excelencia y capacidad de transformar la experiencia de
              compra, venta y arriendo de propiedades en la región.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-white py-20 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Nuestra Historia
            </h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              NorteValle Inmobiliaria nace del profundo conocimiento del mercado
              inmobiliario regional y la necesidad de modernizar la forma en que
              las personas encuentran su hogar ideal. Con años de experiencia en
              ciudades como Cartago, Tuluá, Roldanillo y toda la región del
              Norte del Valle, hemos desarrollado una plataforma que combina
              tecnología de punta con el toque humano que caracteriza nuestra
              región.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Building2 className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-4xl font-bold text-blue-600 mb-2">500+</h3>
              <p className="text-gray-700 font-medium">
                Propiedades Publicadas
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Users className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-4xl font-bold text-blue-600 mb-2">1000+</h3>
              <p className="text-gray-700 font-medium">Clientes Satisfechos</p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Award className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-4xl font-bold text-blue-600 mb-2">10+</h3>
              <p className="text-gray-700 font-medium">Años de Experiencia</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
          Nuestros Valores
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl shadow-sm p-8 text-center border border-gray-100 hover:shadow-xl transition-all">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
              <Shield className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Confianza</h3>
            <p className="text-gray-700 leading-relaxed">
              Construimos relaciones duraderas basadas en la transparencia,
              honestidad y cumplimiento de nuestros compromisos.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-8 text-center border border-gray-100 hover:shadow-xl transition-all">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
              <Heart className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Compromiso</h3>
            <p className="text-gray-700 leading-relaxed">
              Nos dedicamos con pasión a ayudar a cada cliente a encontrar la
              propiedad perfecta que se ajuste a sus necesidades.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-8 text-center border border-gray-100 hover:shadow-xl transition-all">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
              <Target className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Excelencia</h3>
            <p className="text-gray-700 leading-relaxed">
              Buscamos constantemente mejorar nuestros servicios y superar las
              expectativas de quienes confían en nosotros.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-16">
            ¿Por Qué Elegirnos?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">🏡</div>
              <h3 className="text-xl font-bold mb-3">Conocimiento Local</h3>
              <p className="text-blue-100">
                Expertos en el mercado del Norte del Valle del Cauca
              </p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">💻</div>
              <h3 className="text-xl font-bold mb-3">Tecnología Moderna</h3>
              <p className="text-blue-100">
                Plataforma digital intuitiva y fácil de usar
              </p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-xl font-bold mb-3">Atención Personalizada</h3>
              <p className="text-blue-100">
                Acompañamiento en cada paso del proceso
              </p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-3">Respuesta Rápida</h3>
              <p className="text-blue-100">
                Conexión directa entre propietarios y clientes
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          ¿Listo para Encontrar tu Propiedad Ideal?
        </h2>
        <p className="text-xl text-gray-700 mb-10 max-w-2xl mx-auto">
          Únete a cientos de personas que ya han encontrado su hogar perfecto en
          el Norte del Valle
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/propiedades"
            className="bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition-all font-medium shadow-md"
          >
            Ver Propiedades
          </a>
          <a
            href="/contacto"
            className="bg-white text-blue-600 px-8 py-3 rounded-full border-2 border-blue-600 hover:bg-blue-50 transition-all font-medium"
          >
            Contáctanos
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-20 pb-10 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 border-b border-white/10 pb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Building2 className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                NorteValle <span className="text-blue-600">Inmobiliaria</span>
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              La plataforma digital líder para conectar sueños con hogares en
              todo el Norte del Valle del Cauca.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Municipios</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="/cartago" className="hover:text-blue-500">
                  Cartago
                </a>
              </li>
              <li>
                <a href="/tulua" className="hover:text-blue-500">
                  Tulúa
                </a>
              </li>
              <li>
                <a href="/roldanillo" className="hover:text-blue-500">
                  Roldanillo
                </a>
              </li>
              <li>
                <a href="/la-union" className="hover:text-blue-500">
                  La Unión
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Enlaces Rápidos</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="/propiedades" className="hover:text-blue-500">
                  Propiedades
                </a>
              </li>
              <li>
                <a href="/nosotros" className="hover:text-blue-500">
                  Nosotros
                </a>
              </li>
              <li>
                <a href="/contacto" className="hover:text-blue-500">
                  Contacto
                </a>
              </li>
              <li>
                <a href="/publicar" className="hover:text-blue-500">
                  Publicar Anuncio
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contacto</h4>
            <ul className="space-y-4 text-gray-400">
              <li>📞 +57 310 123 4567</li>
              <li>✉️ contacto@nortevalleinmo.com</li>
              <li>📍 Cartago, Valle del Cauca</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} NorteValle Inmobiliaria. Todos los
          derechos reservados.
        </div>
      </footer>
    </div>
  );
}
