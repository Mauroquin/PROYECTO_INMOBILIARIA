"use client";

import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  MapPin,
  Home,
  Bath,
  Bed,
  Maximize2,
  Phone,
  Mail,
  ArrowLeft,
  Share2,
  Heart,
  Calendar,
  Building2,
  CheckCircle2,
  Info,
} from "lucide-react";

const fetchProperty = async (id) => {
  const response = await fetch(`/api/properties/${id}`);
  if (!response.ok) throw new Error("Propiedad no encontrada");
  return response.json();
};

export default function PropertyDetailPage({ params }) {
  const { id } = params;
  const [showContactForm, setShowContactForm] = useState(false);
  const [leadForm, setLeadForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const queryClient = useQueryClient();

  const {
    data: property,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["property", id],
    queryFn: () => fetchProperty(id),
  });

  const createLead = useMutation({
    mutationFn: async (leadData) => {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leadData),
      });
      if (!response.ok) throw new Error("Error al enviar mensaje");
      return response.json();
    },
    onSuccess: () => {
      alert("¡Mensaje enviado! El propietario se contactará contigo pronto.");
      setShowContactForm(false);
      setLeadForm({ name: "", email: "", phone: "", message: "" });
    },
  });

  const handleLeadSubmit = (e) => {
    e.preventDefault();
    createLead.mutate({
      property_id: id,
      ...leadForm,
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          ¡Ups! Algo salió mal.
        </h1>
        <p className="text-gray-600 mb-8 text-center max-w-md">
          No pudimos encontrar la propiedad que estás buscando. Puede que haya
          sido retirada o el enlace sea incorrecto.
        </p>
        <a
          href="/"
          className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold"
        >
          Volver al Inicio
        </a>
      </div>
    );
  }

  const whatsappMessage = `Hola, estoy interesado en la propiedad: ${property.title} (${property.city}). ¿Podría darme más información?`;
  const whatsappUrl = `https://wa.me/${property.owner_phone?.replace(/\s/g, "")}?text=${encodeURIComponent(whatsappMessage)}`;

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
          </div>
          <a
            href="/publicar"
            className="bg-blue-600 text-white px-5 py-2.5 rounded-full font-medium hover:bg-blue-700 shadow-md transition-all"
          >
            Publicar
          </a>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-4 mb-8">
          <a
            href="/"
            className="p-2 hover:bg-white rounded-full transition-colors border border-transparent hover:border-gray-200"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </a>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {property.title}
            </h1>
            <div className="flex items-center gap-2 text-gray-500 mt-1">
              <MapPin className="w-4 h-4" />
              <span>
                {property.neighborhood}, {property.city}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
              <div className="aspect-[16/9] w-full">
                <img
                  src={
                    property.images?.[0] ||
                    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=1200"
                  }
                  alt={property.title}
                  className="w-full h-full object-cover"
                />
              </div>
              {property.images?.length > 1 && (
                <div className="grid grid-cols-4 gap-2 p-4 border-t border-gray-50">
                  {property.images.slice(1, 5).map((img, idx) => (
                    <div
                      key={idx}
                      className="aspect-square rounded-xl overflow-hidden"
                    >
                      <img
                        src={img}
                        alt={`Thumbnail ${idx}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
                <Bed className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                <div className="text-gray-400 text-xs mb-1">Habitaciones</div>
                <div className="text-lg font-bold text-gray-900">
                  {property.bedrooms || "-"}
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
                <Bath className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                <div className="text-gray-400 text-xs mb-1">Baños</div>
                <div className="text-lg font-bold text-gray-900">
                  {property.bathrooms || "-"}
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
                <Maximize2 className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                <div className="text-gray-400 text-xs mb-1">Área</div>
                <div className="text-lg font-bold text-gray-900">
                  {property.area} m²
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
                <Home className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                <div className="text-gray-400 text-xs mb-1">Tipo</div>
                <div className="text-lg font-bold text-gray-900 capitalize">
                  {property.category}
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Info className="w-6 h-6 text-blue-600" />
                Descripción General
              </h2>
              <p className="text-gray-600 leading-relaxed whitespace-pre-line text-lg">
                {property.description}
              </p>
            </div>

            {/* Features List (Mock data for UI completeness) */}
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-blue-600" />
                Características y Comodidades
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full" />
                  <span>Zona de lavandería</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full" />
                  <span>Garaje cubierto</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full" />
                  <span>Seguridad 24/7</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full" />
                  <span>Cerca a transporte público</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar / Contact */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-lg sticky top-24">
              <div className="mb-8 pb-8 border-b border-gray-100">
                <div className="text-gray-400 text-sm mb-1 uppercase tracking-wider font-bold">
                  Precio de {property.type}
                </div>
                <div className="text-4xl font-black text-blue-600">
                  {property.currency}{" "}
                  {new Intl.NumberFormat("es-CO").format(property.price)}
                </div>
                {property.type === "alquiler" && (
                  <span className="text-gray-400 text-lg font-medium">
                    / mes
                  </span>
                )}
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Contactar al Propietario
                </h3>

                <div className="flex items-center gap-4 mb-8 bg-gray-50 p-4 rounded-2xl">
                  <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-xl">
                    {property.owner_name?.[0] || "U"}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">
                      {property.owner_name || "Propietario"}
                    </div>
                    <div className="text-gray-500 text-sm">
                      Verificado por NorteValle
                    </div>
                  </div>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] text-white font-bold py-4 rounded-2xl hover:opacity-90 transition-all flex items-center justify-center gap-3 shadow-md"
                >
                  <Phone className="w-5 h-5" />
                  WhatsApp
                </a>

                <button
                  onClick={() => setShowContactForm(!showContactForm)}
                  className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl hover:bg-blue-700 transition-all flex items-center justify-center gap-3 shadow-md"
                >
                  <Mail className="w-5 h-5" />
                  {showContactForm ? "Cerrar Formulario" : "Enviar Mensaje"}
                </button>

                {showContactForm && (
                  <form
                    onSubmit={handleLeadSubmit}
                    className="space-y-4 pt-4 border-t border-gray-100"
                  >
                    <input
                      type="text"
                      placeholder="Tu nombre"
                      value={leadForm.name}
                      onChange={(e) =>
                        setLeadForm({ ...leadForm, name: e.target.value })
                      }
                      required
                      className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-600"
                    />
                    <input
                      type="email"
                      placeholder="Tu email"
                      value={leadForm.email}
                      onChange={(e) =>
                        setLeadForm({ ...leadForm, email: e.target.value })
                      }
                      required
                      className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-600"
                    />
                    <input
                      type="tel"
                      placeholder="Tu teléfono"
                      value={leadForm.phone}
                      onChange={(e) =>
                        setLeadForm({ ...leadForm, phone: e.target.value })
                      }
                      className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-600"
                    />
                    <textarea
                      placeholder="Mensaje (opcional)"
                      value={leadForm.message}
                      onChange={(e) =>
                        setLeadForm({ ...leadForm, message: e.target.value })
                      }
                      rows={3}
                      className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-600 resize-none"
                    />
                    <button
                      type="submit"
                      disabled={createLead.isPending}
                      className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-all disabled:opacity-50"
                    >
                      {createLead.isPending ? "Enviando..." : "Enviar Consulta"}
                    </button>
                  </form>
                )}

                <div className="pt-6 flex gap-4">
                  <button className="flex-1 border border-gray-100 py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors font-medium text-gray-600">
                    <Heart className="w-5 h-5" /> Guardar
                  </button>
                  <button className="flex-1 border border-gray-100 py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors font-medium text-gray-600">
                    <Share2 className="w-5 h-5" /> Compartir
                  </button>
                </div>
              </div>
            </div>

            {/* Safety Tips */}
            <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100">
              <h4 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                <Info className="w-4 h-4" /> Tips de Seguridad
              </h4>
              <p className="text-blue-700 text-sm">
                Nunca realices pagos por adelantado sin haber visitado la
                propiedad y verificado la documentación legal.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer (Simplified) */}
      <footer className="bg-gray-900 text-white py-10 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400">
            &copy; {new Date().getFullYear()} NorteValle Inmobiliaria. La mejor
            opción en el Norte del Valle.
          </p>
        </div>
      </footer>
    </div>
  );
}
