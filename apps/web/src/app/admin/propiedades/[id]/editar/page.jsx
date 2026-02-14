"use client";

import React, { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import useUpload from "@/utils/useUpload";
import { Building2, Loader2, X, Upload, ArrowLeft } from "lucide-react";

const fetchProperty = async (id) => {
  const response = await fetch(`/api/properties/${id}`);
  if (!response.ok) throw new Error("Propiedad no encontrada");
  return response.json();
};

export default function EditPropertyPage({ params }) {
  const { id } = params;
  const [uploadedImages, setUploadedImages] = useState([]);
  const { upload, uploading } = useUpload();
  const [updateSuccess, setUpdateSuccess] = useState(false);

  const { data: property, isLoading } = useQuery({
    queryKey: ["property", id],
    queryFn: () => fetchProperty(id),
  });

  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    if (property) {
      reset(property);
      setUploadedImages(property.images || []);
    }
  }, [property, reset]);

  const updateMutation = useMutation({
    mutationFn: async (data) => {
      const response = await fetch(`/api/properties/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, images: uploadedImages }),
      });
      if (!response.ok) throw new Error("Error al actualizar");
      return response.json();
    },
    onSuccess: () => {
      setUpdateSuccess(true);
      setTimeout(() => {
        window.location.href = "/admin/propiedades";
      }, 1500);
    },
  });

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    try {
      const uploadPromises = files.map((file) => upload(file));
      const urls = await Promise.all(uploadPromises);
      setUploadedImages((prev) => [...prev, ...urls]);
    } catch (error) {
      console.error("Error uploading images:", error);
      alert("Error al subir las imágenes");
    }
  };

  const removeImage = (index) => {
    setUploadedImages((prev) => prev.filter((_, i) => i !== index));
  };

  const onSubmit = (data) => {
    updateMutation.mutate(data);
  };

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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div
          className="border-b-2 border-blue-600 w-12 h-12 rounded-full"
          style={{
            animation: "spin 1s linear infinite",
          }}
        ></div>
        <style jsx global>{`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (updateSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-3xl shadow-xl max-w-md text-center">
          <div className="text-green-600 text-5xl mb-4">✓</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            ¡Actualizado!
          </h2>
          <p className="text-gray-600">Redirigiendo...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Navigation */}
      <nav className="bg-white shadow-sm h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="/admin/propiedades" className="flex items-center gap-2">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
          <span className="text-gray-600 font-medium">
            Volver a Propiedades
          </span>
        </a>
      </nav>

      <main className="max-w-3xl mx-auto w-full px-4 py-12">
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Editar Propiedad
          </h1>
          <p className="text-gray-500">
            Actualiza la información de esta propiedad
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Información Básica
            </h2>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">
                Título del Anuncio
              </label>
              <input
                {...register("title", { required: true })}
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-600 transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">
                  Tipo de Trámite
                </label>
                <select
                  {...register("type")}
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-600 appearance-none"
                >
                  <option value="venta">Venta</option>
                  <option value="alquiler">Alquiler</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">
                  Categoría
                </label>
                <select
                  {...register("category")}
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-600 appearance-none"
                >
                  <option value="casa">Casa</option>
                  <option value="apartamento">Apartamento</option>
                  <option value="lote">Lote</option>
                  <option value="comercial">Local Comercial</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">
                Precio (COP)
              </label>
              <input
                type="number"
                {...register("price", { required: true })}
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-600 transition-all"
              />
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                {...register("featured")}
                id="featured"
                className="w-5 h-5 text-blue-600 rounded"
              />
              <label
                htmlFor="featured"
                className="text-sm font-bold text-gray-700"
              >
                Marcar como propiedad destacada
              </label>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Ubicación y Detalles
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">
                  Ciudad
                </label>
                <select
                  {...register("city", { required: true })}
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-600 appearance-none"
                >
                  {cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">
                  Barrio
                </label>
                <input
                  {...register("neighborhood")}
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">
                  Habitaciones
                </label>
                <input
                  type="number"
                  {...register("bedrooms")}
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Baños</label>
                <input
                  type="number"
                  {...register("bathrooms")}
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">
                  Área (m²)
                </label>
                <input
                  type="number"
                  {...register("area")}
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">
                Descripción
              </label>
              <textarea
                {...register("description")}
                rows={4}
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-600 resize-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">
                Imágenes
              </label>

              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-600 transition-colors">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="image-upload"
                  disabled={uploading}
                />
                <label htmlFor="image-upload" className="cursor-pointer">
                  {uploading ? (
                    <div
                      className="w-12 h-12 border-b-2 border-blue-600 rounded-full mx-auto mb-4"
                      style={{
                        animation: "spin 1s linear infinite",
                      }}
                    ></div>
                  ) : (
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  )}
                  <p className="text-gray-600 font-medium">
                    {uploading
                      ? "Subiendo imágenes..."
                      : "Click para agregar más imágenes"}
                  </p>
                </label>
              </div>

              {uploadedImages.length > 0 && (
                <div className="grid grid-cols-3 gap-4 mt-4">
                  {uploadedImages.map((url, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={url}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-32 object-cover rounded-xl border border-gray-200"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Información de Contacto
            </h2>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">
                Nombre del Propietario
              </label>
              <input
                {...register("owner_name")}
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-600"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">
                  Teléfono
                </label>
                <input
                  {...register("owner_phone")}
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-600"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Email</label>
                <input
                  type="email"
                  {...register("owner_email")}
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-600"
                />
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <a
              href="/admin/propiedades"
              className="flex-1 py-4 bg-white border border-gray-200 rounded-2xl font-bold text-gray-600 text-center hover:bg-gray-50 transition-all"
            >
              Cancelar
            </a>
            <button
              type="submit"
              disabled={updateMutation.isPending}
              className="flex-[2] py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 shadow-md transition-all disabled:opacity-50"
            >
              {updateMutation.isPending ? "Guardando..." : "Guardar Cambios"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
