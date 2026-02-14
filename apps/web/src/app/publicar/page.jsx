"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import useUpload from "@/utils/useUpload";
import {
  Building2,
  MapPin,
  Home,
  DollarSign,
  Text,
  Phone,
  Mail,
  User,
  Image as ImageIcon,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Loader2,
  X,
  Upload,
} from "lucide-react";

export default function PostPropertyPage() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [uploadedImages, setUploadedImages] = useState([]);
  const { upload, uploading } = useUpload();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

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

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          images: uploadedImages,
        }),
      });

      if (!response.ok) throw new Error("Error al publicar");

      setSubmitted(true);
    } catch (error) {
      console.error(error);
      alert(
        "Hubo un error al publicar tu propiedad. Por favor intenta de nuevo.",
      );
    } finally {
      setIsSubmitting(false);
    }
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

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <div className="bg-white p-12 rounded-3xl shadow-xl max-w-md w-full text-center">
          <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            ¡Publicación Exitosa!
          </h1>
          <p className="text-gray-600 mb-8">
            Tu propiedad ha sido registrada y pronto estará disponible para
            miles de interesados en el Norte del Valle.
          </p>
          <div className="space-y-4">
            <a
              href="/"
              className="block w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-all"
            >
              Volver al Inicio
            </a>
            <button
              onClick={() => setSubmitted(false)}
              className="text-blue-600 font-bold hover:underline"
            >
              Publicar otra propiedad
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Navigation */}
      <nav className="bg-white shadow-sm h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="/" className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Building2 className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold text-gray-900 tracking-tight">
            NorteValle <span className="text-blue-600">Inmobiliaria</span>
          </span>
        </a>
        <a href="/" className="text-gray-500 hover:text-gray-900 font-medium">
          Cancelar
        </a>
      </nav>

      <main className="max-w-3xl mx-auto w-full px-4 py-12">
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Publicar una Propiedad
          </h1>
          <p className="text-gray-500">
            Completa los datos para llegar a miles de clientes potenciales.
          </p>

          {/* Progress Bar */}
          <div className="mt-8 flex items-center gap-4">
            <div
              className={`h-2 flex-1 rounded-full ${step >= 1 ? "bg-blue-600" : "bg-gray-200"}`}
            />
            <div
              className={`h-2 flex-1 rounded-full ${step >= 2 ? "bg-blue-600" : "bg-gray-200"}`}
            />
            <div
              className={`h-2 flex-1 rounded-full ${step >= 3 ? "bg-blue-600" : "bg-gray-200"}`}
            />
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {step === 1 && (
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-4">
                <Info className="w-5 h-5 text-blue-600" /> Información Básica
              </h2>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">
                  Título del Anuncio
                </label>
                <input
                  {...register("title", { required: true })}
                  placeholder="Ej: Casa Moderna en Cartago sector Santa Ana"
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
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="number"
                    {...register("price", { required: true })}
                    placeholder="0"
                    className="w-full p-4 pl-12 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-600 transition-all"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-blue-600" /> Ubicación y
                Detalles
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
                    <option value="">Selecciona una ciudad</option>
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
                    placeholder="Nombre del barrio"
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
                  <label className="text-sm font-bold text-gray-700">
                    Baños
                  </label>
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
                  Descripción Detallada
                </label>
                <textarea
                  {...register("description")}
                  rows={4}
                  placeholder="Describe las ventajas de tu propiedad..."
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-600 resize-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">
                  Imágenes de la Propiedad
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
                      <Loader2 className="w-12 h-12 text-blue-600 mx-auto mb-4 animate-spin" />
                    ) : (
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    )}
                    <p className="text-gray-600 font-medium">
                      {uploading
                        ? "Subiendo imágenes..."
                        : "Click para subir imágenes"}
                    </p>
                    <p className="text-gray-400 text-sm mt-2">
                      Formatos: JPG, PNG, WEBP (máx 5MB por imagen)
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
          )}

          {step === 3 && (
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-4">
                <User className="w-5 h-5 text-blue-600" /> Información de
                Contacto
              </h2>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">
                  Nombre Completo
                </label>
                <input
                  {...register("owner_name", { required: true })}
                  placeholder="Tu nombre"
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-600"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">
                    Teléfono / WhatsApp
                  </label>
                  <input
                    {...register("owner_phone", { required: true })}
                    placeholder="310 000 0000"
                    className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-600"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    {...register("owner_email")}
                    placeholder="tu@email.com"
                    className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-sm text-blue-700">
                Al publicar, aceptas nuestros términos y condiciones. Tu
                información será mostrada a posibles interesados para facilitar
                el contacto directo.
              </div>
            </div>
          )}

          <div className="flex gap-4">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="flex-1 flex items-center justify-center gap-2 py-4 bg-white border border-gray-200 rounded-2xl font-bold text-gray-600 hover:bg-gray-50 transition-all"
              >
                <ChevronLeft className="w-5 h-5" /> Atrás
              </button>
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                className="flex-[2] flex items-center justify-center gap-2 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 shadow-md transition-all"
              >
                Siguiente <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-[2] flex items-center justify-center gap-2 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 shadow-md transition-all disabled:opacity-50"
              >
                {isSubmitting ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  "Publicar Ahora"
                )}
              </button>
            )}
          </div>
        </form>
      </main>
    </div>
  );
}

function Info(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  );
}
