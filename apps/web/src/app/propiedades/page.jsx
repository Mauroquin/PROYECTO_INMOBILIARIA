"use client";

import { useState, useEffect } from "react";
import {
  Search,
  MapPin,
  Home,
  Bed,
  Bath,
  Maximize,
  ChevronDown,
  Building2,
  ArrowRight,
  Phone,
  Mail,
  Instagram,
  Facebook,
} from "lucide-react";

export default function PropiedadesPage() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const cities = [
    "Cartago",
    "Tuluá",
    "Roldanillo",
    "La Unión",
    "Obando",
    "Zarzal",
    "Andalucía",
    "Bugalagrande",
    "Sevilla",
    "Caicedonia",
    "Ansermanuevo",
    "Alcalá",
    "Toro",
    "Bolívar",
  ];
  const types = [
    "Casa",
    "Apartamento",
    "Lote",
    "Finca",
    "Local Comercial",
    "Oficina",
    "Bodega",
  ];
  const categories = ["Venta", "Arriendo"];

  useEffect(() => {
    fetchProperties();
  }, [selectedCity, selectedType, selectedCategory]);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (selectedCity) params.append("city", selectedCity);
      if (selectedType) params.append("type", selectedType);
      if (selectedCategory) params.append("category", selectedCategory);

      const response = await fetch(`/api/properties?${params.toString()}`);
      if (!response.ok) {
        throw new Error(
          `Error fetching properties: [${response.status}] ${response.statusText}`,
        );
      }
      const data = await response.json();
      setProperties(data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError(
        "No se pudieron cargar las propiedades. Por favor intenta de nuevo.",
      );
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price, currency = "COP") => {
    if (currency === "COP") {
      return `$${(price / 1000000).toFixed(0)}M`;
    }
    return `$${price.toLocaleString()}`;
  };

  const filteredProperties = properties.filter((property) => {
    const matchesSearch =
      searchTerm === "" ||
      property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.neighborhood?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesMinPrice =
      minPrice === "" || property.price >= parseFloat(minPrice);
    const matchesMaxPrice =
      maxPrice === "" || property.price <= parseFloat(maxPrice);

    return matchesSearch && matchesMinPrice && matchesMaxPrice;
  });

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
            <a href="/propiedades" className="text-blue-600 font-bold">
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
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Todas las Propiedades
          </h1>
          <p className="text-xl text-blue-100">
            Encuentra tu hogar ideal en el Norte del Valle del Cauca
          </p>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-white shadow-lg -mt-8 mx-4 md:mx-auto max-w-7xl rounded-2xl p-6 relative z-10 border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Buscar por palabra clave..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* City Filter */}
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-600 h-5 w-5" />
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white font-medium text-gray-700"
            >
              <option value="">Todas las ciudades</option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 pointer-events-none" />
          </div>

          {/* Type Filter */}
          <div className="relative">
            <Home className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-600 h-5 w-5" />
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white font-medium text-gray-700"
            >
              <option value="">Todos los tipos</option>
              {types.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 pointer-events-none" />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white font-medium text-gray-700"
            >
              <option value="">Venta y Arriendo</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 pointer-events-none" />
          </div>
        </div>

        {/* Price Range */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Precio Mínimo (COP)
            </label>
            <input
              type="number"
              placeholder="Ej: 50000000"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Precio Máximo (COP)
            </label>
            <input
              type="number"
              placeholder="Ej: 500000000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Mostrando{" "}
            <span className="font-semibold text-gray-900">
              {filteredProperties.length}
            </span>{" "}
            {filteredProperties.length === 1 ? "propiedad" : "propiedades"}
          </p>
        </div>

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Cargando propiedades...</p>
          </div>
        )}

        {/* Properties Grid */}
        {!loading && !error && (
          <>
            {filteredProperties.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl shadow-sm border border-gray-100">
                <Home className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  No se encontraron propiedades
                </h3>
                <p className="text-gray-600">
                  Intenta ajustar los filtros de búsqueda
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProperties.map((property) => (
                  <a
                    key={property.id}
                    href={`/propiedades/${property.id}`}
                    className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-xl transition-all border border-gray-100 group"
                  >
                    {/* Property Image */}
                    <div className="relative h-56 bg-gray-200">
                      {property.images && property.images.length > 0 ? (
                        <img
                          src={property.images[0]}
                          alt={property.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Home className="h-16 w-16 text-gray-400" />
                        </div>
                      )}
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                          {property.category}
                        </span>
                        {property.featured && (
                          <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                            Destacada
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Property Info */}
                    <div className="p-6">
                      <div className="flex items-center text-gray-500 text-sm mb-2">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span>
                          {property.city}
                          {property.neighborhood
                            ? `, ${property.neighborhood}`
                            : ""}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                        {property.title}
                      </h3>

                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {property.description}
                      </p>

                      {/* Features */}
                      <div className="flex items-center space-x-4 text-gray-600 text-sm mb-4 pb-4 border-b border-gray-50">
                        {property.bedrooms && (
                          <div className="flex items-center">
                            <Bed className="h-4 w-4 mr-1" />
                            <span>{property.bedrooms}</span>
                          </div>
                        )}
                        {property.bathrooms && (
                          <div className="flex items-center">
                            <Bath className="h-4 w-4 mr-1" />
                            <span>{property.bathrooms}</span>
                          </div>
                        )}
                        {property.area && (
                          <div className="flex items-center">
                            <Maximize className="h-4 w-4 mr-1" />
                            <span>{property.area}m²</span>
                          </div>
                        )}
                      </div>

                      {/* Price */}
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-2xl font-black text-blue-600">
                            {formatPrice(property.price, property.currency)}
                          </p>
                          <p className="text-xs text-gray-500 font-medium">
                            {property.type}
                          </p>
                        </div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </>
        )}
      </div>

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
