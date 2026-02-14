"use client";

import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Building2,
  Edit2,
  Trash2,
  Star,
  MapPin,
  Eye,
  DollarSign,
} from "lucide-react";

const fetchProperties = async () => {
  const response = await fetch("/api/properties");
  if (!response.ok) throw new Error("Error al obtener propiedades");
  return response.json();
};

export default function AdminPropertiesPage() {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState("all");

  const { data: properties, isLoading } = useQuery({
    queryKey: ["admin-properties"],
    queryFn: fetchProperties,
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const response = await fetch(`/api/properties/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Error al eliminar");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["admin-properties"]);
      alert("Propiedad eliminada exitosamente");
    },
  });

  const toggleFeatured = useMutation({
    mutationFn: async ({ id, featured }) => {
      const property = properties.find((p) => p.id === id);
      const response = await fetch(`/api/properties/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...property, featured }),
      });
      if (!response.ok) throw new Error("Error al actualizar");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["admin-properties"]);
    },
  });

  const handleDelete = (id, title) => {
    if (confirm(`¿Estás seguro de eliminar "${title}"?`)) {
      deleteMutation.mutate(id);
    }
  };

  const filteredProperties =
    properties?.filter((p) => {
      if (filter === "all") return true;
      if (filter === "featured") return p.featured;
      return p.type === filter;
    }) || [];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Admin Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Building2 className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">
              Panel <span className="text-blue-600">Administrativo</span>
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="/admin"
              className="text-gray-600 hover:text-blue-600 font-medium"
            >
              Dashboard
            </a>
            <a href="/admin/propiedades" className="text-blue-600 font-medium">
              Propiedades
            </a>
            <a
              href="/admin/leads"
              className="text-gray-600 hover:text-blue-600 font-medium"
            >
              Leads
            </a>
            <a
              href="/"
              className="text-gray-600 hover:text-blue-600 font-medium"
            >
              Ver Sitio
            </a>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Gestión de Propiedades
            </h1>
            <p className="text-gray-500">
              Administra todas las propiedades publicadas
            </p>
          </div>
          <a
            href="/publicar"
            className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all"
          >
            + Nueva Propiedad
          </a>
        </div>

        {/* Filters */}
        <div className="bg-white p-4 rounded-2xl border border-gray-100 mb-6 flex gap-3">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-xl font-medium ${filter === "all" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600"}`}
          >
            Todas ({properties?.length || 0})
          </button>
          <button
            onClick={() => setFilter("featured")}
            className={`px-4 py-2 rounded-xl font-medium ${filter === "featured" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600"}`}
          >
            Destacadas ({properties?.filter((p) => p.featured).length || 0})
          </button>
          <button
            onClick={() => setFilter("venta")}
            className={`px-4 py-2 rounded-xl font-medium ${filter === "venta" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600"}`}
          >
            Venta
          </button>
          <button
            onClick={() => setFilter("alquiler")}
            className={`px-4 py-2 rounded-xl font-medium ${filter === "alquiler" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600"}`}
          >
            Alquiler
          </button>
        </div>

        {/* Properties Table */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          {filteredProperties.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="text-left p-4 font-bold text-gray-700">
                      Propiedad
                    </th>
                    <th className="text-left p-4 font-bold text-gray-700">
                      Ubicación
                    </th>
                    <th className="text-left p-4 font-bold text-gray-700">
                      Precio
                    </th>
                    <th className="text-left p-4 font-bold text-gray-700">
                      Tipo
                    </th>
                    <th className="text-center p-4 font-bold text-gray-700">
                      Estado
                    </th>
                    <th className="text-center p-4 font-bold text-gray-700">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProperties.map((property) => (
                    <tr
                      key={property.id}
                      className="border-b border-gray-50 hover:bg-gray-50"
                    >
                      <td className="p-4">
                        <div className="flex items-center gap-4">
                          <img
                            src={
                              property.images?.[0] ||
                              "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=200"
                            }
                            alt={property.title}
                            className="w-16 h-16 object-cover rounded-xl"
                          />
                          <div>
                            <div className="font-bold text-gray-900">
                              {property.title}
                            </div>
                            <div className="text-gray-500 text-sm">
                              {property.category}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin className="w-4 h-4" />
                          <span>{property.city}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="font-bold text-gray-900">
                          $
                          {new Intl.NumberFormat("es-CO").format(
                            property.price,
                          )}
                        </div>
                        <div className="text-gray-500 text-sm capitalize">
                          {property.type}
                        </div>
                      </td>
                      <td className="p-4 capitalize text-gray-600">
                        {property.type}
                      </td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() =>
                            toggleFeatured.mutate({
                              id: property.id,
                              featured: !property.featured,
                            })
                          }
                          className={`p-2 rounded-lg ${property.featured ? "bg-yellow-100 text-yellow-600" : "bg-gray-100 text-gray-400"}`}
                          title={
                            property.featured
                              ? "Quitar destacado"
                              : "Marcar como destacado"
                          }
                        >
                          <Star
                            className="w-4 h-4"
                            fill={property.featured ? "currentColor" : "none"}
                          />
                        </button>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center justify-center gap-2">
                          <a
                            href={`/propiedades/${property.id}`}
                            target="_blank"
                            className="p-2 hover:bg-gray-100 rounded-lg text-gray-600"
                            title="Ver propiedad"
                          >
                            <Eye className="w-4 h-4" />
                          </a>
                          <a
                            href={`/admin/propiedades/${property.id}/editar`}
                            className="p-2 hover:bg-blue-100 rounded-lg text-blue-600"
                            title="Editar"
                          >
                            <Edit2 className="w-4 h-4" />
                          </a>
                          <button
                            onClick={() =>
                              handleDelete(property.id, property.title)
                            }
                            className="p-2 hover:bg-red-100 rounded-lg text-red-600"
                            title="Eliminar"
                            disabled={deleteMutation.isPending}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-16 text-gray-400">
              No hay propiedades en esta categoría
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
