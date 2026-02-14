"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Building2,
  Users,
  MessageSquare,
  TrendingUp,
  Home,
  Mail,
} from "lucide-react";

const fetchStats = async () => {
  const [properties, leads] = await Promise.all([
    fetch("/api/properties").then((r) => r.json()),
    fetch("/api/leads").then((r) => r.json()),
  ]);
  return { properties, leads };
};

export default function AdminDashboard() {
  const { data, isLoading } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: fetchStats,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const stats = {
    totalProperties: data?.properties?.length || 0,
    totalLeads: data?.leads?.length || 0,
    featuredProperties: data?.properties?.filter((p) => p.featured).length || 0,
    recentLeads:
      data?.leads?.filter((l) => {
        const leadDate = new Date(l.created_at);
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        return leadDate > weekAgo;
      }).length || 0,
  };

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
            <a href="/admin" className="text-blue-600 font-medium">
              Dashboard
            </a>
            <a
              href="/admin/propiedades"
              className="text-gray-600 hover:text-blue-600 font-medium"
            >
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-500">
            Vista general de tu plataforma inmobiliaria
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-100 p-3 rounded-2xl">
                <Home className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-2xl font-black text-gray-900">
                {stats.totalProperties}
              </span>
            </div>
            <div className="text-gray-600 font-medium">Propiedades Totales</div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-100 p-3 rounded-2xl">
                <MessageSquare className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-2xl font-black text-gray-900">
                {stats.totalLeads}
              </span>
            </div>
            <div className="text-gray-600 font-medium">Consultas Recibidas</div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-purple-100 p-3 rounded-2xl">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-2xl font-black text-gray-900">
                {stats.featuredProperties}
              </span>
            </div>
            <div className="text-gray-600 font-medium">
              Propiedades Destacadas
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-orange-100 p-3 rounded-2xl">
                <Mail className="w-6 h-6 text-orange-600" />
              </div>
              <span className="text-2xl font-black text-gray-900">
                {stats.recentLeads}
              </span>
            </div>
            <div className="text-gray-600 font-medium">Nuevos esta semana</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Acciones Rápidas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a
              href="/publicar"
              className="bg-blue-600 text-white p-6 rounded-2xl font-bold text-center hover:bg-blue-700 transition-all"
            >
              + Nueva Propiedad
            </a>
            <a
              href="/admin/propiedades"
              className="bg-gray-100 text-gray-900 p-6 rounded-2xl font-bold text-center hover:bg-gray-200 transition-all"
            >
              Gestionar Propiedades
            </a>
            <a
              href="/admin/leads"
              className="bg-gray-100 text-gray-900 p-6 rounded-2xl font-bold text-center hover:bg-gray-200 transition-all"
            >
              Ver Consultas
            </a>
          </div>
        </div>

        {/* Recent Leads */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Consultas Recientes
          </h2>
          {data?.leads?.length > 0 ? (
            <div className="space-y-4">
              {data.leads.slice(0, 5).map((lead) => (
                <div
                  key={lead.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl"
                >
                  <div className="flex-1">
                    <div className="font-bold text-gray-900">{lead.name}</div>
                    <div className="text-gray-500 text-sm">
                      {lead.email} • {lead.phone || "Sin teléfono"}
                    </div>
                    {lead.property_title && (
                      <div className="text-blue-600 text-sm mt-1">
                        Propiedad: {lead.property_title}
                      </div>
                    )}
                  </div>
                  <div className="text-gray-400 text-sm">
                    {new Date(lead.created_at).toLocaleDateString("es-CO")}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-400 py-12">
              No hay consultas aún
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
