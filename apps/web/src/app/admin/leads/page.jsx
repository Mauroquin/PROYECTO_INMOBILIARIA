"use client";

import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Building2,
  Mail,
  Phone,
  MessageSquare,
  Calendar,
  Home,
} from "lucide-react";

const fetchLeads = async () => {
  const response = await fetch("/api/leads");
  if (!response.ok) throw new Error("Error al obtener leads");
  return response.json();
};

export default function AdminLeadsPage() {
  const [filter, setFilter] = useState("all");

  const { data: leads, isLoading } = useQuery({
    queryKey: ["admin-leads"],
    queryFn: fetchLeads,
  });

  const filteredLeads =
    leads?.filter((lead) => {
      if (filter === "all") return true;
      if (filter === "recent") {
        const leadDate = new Date(lead.created_at);
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        return leadDate > weekAgo;
      }
      return true;
    }) || [];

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
            <a
              href="/admin/propiedades"
              className="text-gray-600 hover:text-blue-600 font-medium"
            >
              Propiedades
            </a>
            <a href="/admin/leads" className="text-blue-600 font-medium">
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Consultas de Clientes
          </h1>
          <p className="text-gray-500">
            Gestiona todas las consultas recibidas
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white p-4 rounded-2xl border border-gray-100 mb-6 flex gap-3">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-xl font-medium ${filter === "all" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600"}`}
          >
            Todas ({leads?.length || 0})
          </button>
          <button
            onClick={() => setFilter("recent")}
            className={`px-4 py-2 rounded-xl font-medium ${filter === "recent" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600"}`}
          >
            Últimos 7 días
          </button>
        </div>

        {/* Leads List */}
        <div className="space-y-4">
          {filteredLeads.length > 0 ? (
            filteredLeads.map((lead) => (
              <div
                key={lead.id}
                className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-xl">
                      {lead.name[0].toUpperCase()}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">
                        {lead.name}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(lead.created_at).toLocaleDateString(
                            "es-CO",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            },
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {lead.property_title && (
                  <div className="mb-4 p-4 bg-blue-50 rounded-2xl border border-blue-100">
                    <div className="flex items-center gap-2 text-blue-900 font-medium mb-1">
                      <Home className="w-4 h-4" />
                      Interesado en:
                    </div>
                    <div className="text-blue-700 font-bold">
                      {lead.property_title}
                    </div>
                    {lead.property_city && (
                      <div className="text-blue-600 text-sm">
                        {lead.property_city}
                      </div>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <Mail className="w-5 h-5 text-gray-400" />
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Email</div>
                      <a
                        href={`mailto:${lead.email}`}
                        className="text-gray-900 font-medium hover:text-blue-600"
                      >
                        {lead.email}
                      </a>
                    </div>
                  </div>

                  {lead.phone && (
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                      <Phone className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="text-xs text-gray-500 mb-1">
                          Teléfono
                        </div>
                        <a
                          href={`tel:${lead.phone}`}
                          className="text-gray-900 font-medium hover:text-blue-600"
                        >
                          {lead.phone}
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                {lead.message && (
                  <div className="mt-4 p-4 bg-gray-50 rounded-2xl">
                    <div className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                      <MessageSquare className="w-4 h-4" />
                      Mensaje
                    </div>
                    <p className="text-gray-600">{lead.message}</p>
                  </div>
                )}

                <div className="mt-4 flex gap-3">
                  <a
                    href={`mailto:${lead.email}`}
                    className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold text-center hover:bg-blue-700 transition-all"
                  >
                    Responder por Email
                  </a>
                  {lead.phone && (
                    <a
                      href={`https://wa.me/${lead.phone.replace(/\s/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-[#25D366] text-white py-3 rounded-xl font-bold text-center hover:opacity-90 transition-all"
                    >
                      WhatsApp
                    </a>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white p-16 rounded-3xl border border-gray-100 text-center">
              <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-400 mb-2">
                No hay consultas aún
              </h3>
              <p className="text-gray-400">
                Las consultas de clientes aparecerán aquí
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
