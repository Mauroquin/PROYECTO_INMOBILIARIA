"use client";

import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Search,
  MapPin,
  Home,
  Key,
  Building2,
  Phone,
  Mail,
  Instagram,
  Facebook,
  ArrowRight,
} from "lucide-react";

const fetchProperties = async (filters) => {
  const params = new URLSearchParams(filters);
  const response = await fetch(`/api/properties?${params.toString()}`);
  if (!response.ok) throw new Error("Failed to fetch properties");
  return response.json();
};

export default function HomePage() {
  const [filters, setFilters] = useState({ city: "", type: "", category: "" });

  const { data: properties, isLoading } = useQuery({
    queryKey: ["properties", filters],
    queryFn: () => fetchProperties(filters),
  });

  const featuredProperties = properties?.filter((p) => p.featured) || [];

  const cities = [
    "Cartago",
    "Tulúa",
    "Sevilla",
    "Zarzal",
    "Roldanillo",
    "La Unión",
    "Caicedonia",
    "Obando",
    "Ansermanuevo",
    "Alcalá",
    "Toro",
    "Bolívar",
  ];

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
            <a
              href="/nosotros"
              className="text-gray-600 hover:text-blue-600 font-medium"
            >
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
      <section className="relative h-[600px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=2000"
            alt="Real Estate background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative z-10 max-w-4xl w-full px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
            Encuentra el hogar de tus sueños en el{" "}
            <span className="text-blue-400">Norte del Valle</span>
          </h1>
          <p className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
            La plataforma líder para comprar, vender o arrendar propiedades en
            Cartago, Tulúa y toda la región.
          </p>

          {/* Search Bar */}
          <div className="bg-white p-2 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2 max-w-3xl mx-auto">
            <div className="flex-1 flex items-center px-4 gap-2 border-b md:border-b-0 md:border-r border-gray-100 py-3">
              <MapPin className="text-blue-600 w-5 h-5" />
              <select
                className="w-full bg-transparent outline-none text-gray-700 font-medium appearance-none"
                value={filters.city}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, city: e.target.value }))
                }
              >
                <option value="">Cualquier Ciudad</option>
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex-1 flex items-center px-4 gap-2 border-b md:border-b-0 md:border-r border-gray-100 py-3">
              <Home className="text-blue-600 w-5 h-5" />
              <select
                className="w-full bg-transparent outline-none text-gray-700 font-medium appearance-none"
                value={filters.type}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, type: e.target.value }))
                }
              >
                <option value="">Tipo de Trámite</option>
                <option value="venta">Venta</option>
                <option value="alquiler">Alquiler</option>
              </select>
            </div>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2">
              <Search className="w-5 h-5" />
              Buscar
            </button>
          </div>
        </div>
      </section>

      {/* Stats/Features Section */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-blue-600 mb-1">500+</div>
            <div className="text-gray-500 font-medium">Propiedades</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-blue-600 mb-1">18+</div>
            <div className="text-gray-500 font-medium">Municipios</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-blue-600 mb-1">1000+</div>
            <div className="text-gray-500 font-medium">Clientes Felices</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-blue-600 mb-1">10+</div>
            <div className="text-gray-500 font-medium">Años de Experiencia</div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Propiedades Destacadas
            </h2>
            <p className="text-gray-500">
              Las mejores oportunidades en la región seleccionadas para ti.
            </p>
          </div>
          <a
            href="/propiedades"
            className="text-blue-600 font-bold flex items-center gap-1 hover:underline"
          >
            Ver todas <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="bg-white rounded-2xl h-96 animate-pulse border border-gray-100"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <div
                key={property.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
              >
                <div className="relative h-64">
                  <img
                    src={
                      property.images?.[0] ||
                      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800"
                    }
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                      {property.type === "venta" ? "En Venta" : "En Arriendo"}
                    </span>
                    <span className="bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                      {property.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-1 text-gray-400 text-sm mb-2">
                    <MapPin className="w-4 h-4" />
                    {property.city}, {property.neighborhood}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-1">
                    {property.title}
                  </h3>
                  <p className="text-2xl font-black text-blue-600 mb-6">
                    {property.currency}{" "}
                    {new Intl.NumberFormat("es-CO").format(property.price)}
                  </p>

                  <div className="grid grid-cols-3 gap-4 border-t border-gray-50 pt-6">
                    <div className="text-center">
                      <div className="text-gray-400 text-xs mb-1">
                        Habitaciones
                      </div>
                      <div className="font-bold text-gray-700">
                        {property.bedrooms || "-"}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-gray-400 text-xs mb-1">Baños</div>
                      <div className="font-bold text-gray-700">
                        {property.bathrooms || "-"}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-gray-400 text-xs mb-1">Área</div>
                      <div className="font-bold text-gray-700">
                        {property.area} m²
                      </div>
                    </div>
                  </div>

                  <a
                    href={`/propiedades/${property.id}`}
                    className="mt-8 w-full block text-center bg-gray-50 text-gray-900 font-bold py-3 rounded-xl hover:bg-blue-600 hover:text-white transition-all"
                  >
                    Ver Detalles
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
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
              todo el Norte del Valle del Cauca. Eficiencia y confianza en cada
              paso.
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
                <a href="/venta" className="hover:text-blue-500">
                  Propiedades en Venta
                </a>
              </li>
              <li>
                <a href="/arriendo" className="hover:text-blue-500">
                  Propiedades en Arriendo
                </a>
              </li>
              <li>
                <a href="/publicar" className="hover:text-blue-500">
                  Publicar Anuncio
                </a>
              </li>
              <li>
                <a href="/faq" className="hover:text-blue-500">
                  Preguntas Frecuentes
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contacto</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-blue-500 shrink-0" />
                <span>+57 310 123 4567</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-blue-500 shrink-0" />
                <span>contacto@nortevalleinmo.com</span>
              </li>
              <li className="flex items-center gap-4 pt-4">
                <a
                  href="#"
                  className="bg-white/5 p-2 rounded-full hover:bg-blue-600 transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="bg-white/5 p-2 rounded-full hover:bg-blue-600 transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </li>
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
