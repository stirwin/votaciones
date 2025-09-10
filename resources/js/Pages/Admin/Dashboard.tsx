"use client"
import React, { useState } from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import AdminLayout from "@/Layouts/AdminLayout"
import { Head, usePage } from "@inertiajs/react"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import { toast, Toaster } from 'sonner';
import { PageProps } from "@inertiajs/core";

// Define interfaces for the data structure
interface Candidato {
  id: number;
  nombre: string;
  votos: number;
  porcentaje: number;
  foto?: string;
}

interface Consejo {
  id: string | number;
  nombre: string;
  roles: {
    [key: string]: {
      rol_id: string;
      total_votos: number;
      candidatos: Candidato[];
    };
  };
  totalVotos: number;
  participacion: number;
}

interface EstadisticasVotacion {
  totalVotantes: number;
  votosEmitidos: number;
  participacion: number;
  ultimaActualizacion: string;
  consejos: Consejo[];
}

interface PagePropsWithStats extends PageProps {
  estadisticasVotacion: EstadisticasVotacion;
}

function ucfirst(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function ExportVotesButton() {
  const handleExportVotes = () => {
    // Mostrar un mensaje informativo
    toast.success('Descarga iniciada');
    // Redirigir al usuario para iniciar la descarga del Excel
    window.location.href = route('votes.export');
  };

  return (
    <Button 
      className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      onClick={handleExportVotes}
    >
      <Download className="h-4 w-4 mr-2" />
      Exportar Votaciones
    </Button>
  );
}

export default function AdminDashboard() {
  const { estadisticasVotacion } = usePage<PagePropsWithStats>().props;
  const [activeTab, setActiveTab] = useState<string | undefined>(
    estadisticasVotacion.consejos.length > 0 ? String(estadisticasVotacion.consejos[0].id) : undefined
  );

  return (
    <AdminLayout>
      <Head title="Dashboard" />
      <div className="space-y-6">
        {/* Tarjetas de Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">Total Votantes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{estadisticasVotacion.totalVotantes}</div>
              <p className="text-xs text-gray-500 mt-1">Estudiantes, docentes y egresados</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">Votos Emitidos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{estadisticasVotacion.votosEmitidos}</div>
              <p className="text-xs text-gray-500 mt-1">
                Última actualización: {new Date(estadisticasVotacion.ultimaActualizacion).toLocaleString("es-ES", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">Participación</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{estadisticasVotacion.participacion}%</div>
              <div className="w-full bg-gray-100 rounded-full h-2.5 mt-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2.5 rounded-full"
                  style={{ width: `${estadisticasVotacion.participacion}%` }}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Resultados por Consejo */}
        <div className="flex justify-end mb-4">
          <ExportVotesButton />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-800 mb-4">Resultados por Consejo</h2>
          {estadisticasVotacion.consejos.length > 0 ? (
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="mb-4">
                {estadisticasVotacion.consejos.map((consejo: Consejo) => (
                  <TabsTrigger key={consejo.id} value={String(consejo.id)}>
                    {consejo.nombre}
                  </TabsTrigger>
                ))}
              </TabsList>

              {estadisticasVotacion.consejos.map((consejo: Consejo) => (
                <TabsContent key={consejo.id} value={String(consejo.id)}>
                  <Card className="border border-gray-200 shadow-md">
                    <CardHeader className="bg-gradient-to-r from-blue-50 to-white border-b">
                      <CardTitle className="text-blue-800">{consejo.nombre}</CardTitle>
                      <CardDescription>
                        Total de votos: {Object.values(consejo.roles).reduce((acc, rolData) => acc + rolData.total_votos, 0)}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="pt-6">
                      {Object.entries(consejo.roles).map(([roleName, rolData]) => (
                        <div key={rolData.rol_id} className="mb-8 last:mb-0">
                          <div className="mb-4 pb-2 border-b">
                            <h3 className="text-lg font-semibold text-gray-800 flex items-center">
                              <span className="inline-block w-3 h-3 rounded-full bg-blue-500 mr-2"></span>
                              {ucfirst(roleName)}
                              <span className="ml-2 text-sm font-normal text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                                {rolData.total_votos} votos
                              </span>
                            </h3>
                          </div>

                          {rolData.rol_id === "blanco" ? (
                            <div className="bg-gray-50 p-4 rounded-lg border">
                              <p className="text-gray-700">Votos en Blanco: {rolData.total_votos}</p>
                            </div>
                          ) : (
                            <div>
                              {/* Lista unificada de candidatos con barras de progreso integradas */}
                              <div className="space-y-4">
                                {rolData.candidatos
                                  .slice()
                                  .sort((a: Candidato, b: Candidato) => b.votos - a.votos)
                                  .map((candidato: Candidato, index: number) => {
                                    // Calcular el porcentaje máximo para las barras
                                    const maxVotos = Math.max(...rolData.candidatos.map((c: Candidato) => c.votos))
                                    const porcentajeRelativo = (candidato.votos / maxVotos) * 100

                                    return (
                                      <div
                                        key={candidato.id || index}
                                        className={cn(
                                          "rounded-lg border overflow-hidden",
                                          index === 0 ? "border-blue-200 shadow-sm" : "border-gray-200",
                                        )}
                                      >
                                        <div className="flex items-center p-3">
                                          {/* Posición del candidato */}
                                          <div
                                            className={cn(
                                              "flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold mr-3",
                                              index === 0
                                                ? "bg-yellow-500 text-white"
                                                : index === 1
                                                  ? "bg-gray-300 text-gray-700"
                                                  : index === 2
                                                    ? "bg-amber-600 text-amber-50"
                                                    : "bg-gray-200 text-gray-700",
                                            )}
                                          >
                                            #{index + 1}
                                          </div>

                                          {/* Foto del candidato */}
                                          <div className="h-12 w-12 rounded-full overflow-hidden border border-gray-200 bg-white flex-shrink-0">
                                            {candidato.foto ? (
                                              <img
                                                src={`/storage/${candidato.foto}`}
                                                alt={candidato.nombre}
                                                className="object-cover w-full h-full"
                                              />
                                            ) : (
                                              <img
                                                src="/placeholder.svg"
                                                alt="placeholder"
                                                className="object-cover w-full h-full"
                                              />
                                            )}
                                          </div>

                                          {/* Información del candidato */}
                                          <div className="ml-3 flex-1">
                                            <p className="font-medium text-gray-800">{candidato.nombre}</p>
                                            <div className="flex items-center text-sm text-gray-500">
                                              <span className="font-medium text-blue-600">{candidato.votos}</span>
                                              <span className="mx-1">votos</span>
                                              <span className="font-medium text-blue-600">({candidato.porcentaje}%)</span>
                                            </div>
                                          </div>
                                        </div>

                                        {/* Barra de progreso separada */}
                                        <div className="h-2 w-full bg-gray-100">
                                          <div
                                            className={cn(
                                              "h-2 transition-all duration-500",
                                              index === 0 ? "bg-blue-500" : index === 1 ? "bg-blue-400" : "bg-blue-300",
                                            )}
                                            style={{ width: `${porcentajeRelativo}%` }}
                                          />
                                        </div>
                                      </div>
                                    )
                                  })}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
          ) : (
            <Card>
              <CardContent className="py-8 text-center text-gray-500">
                No hay datos disponibles para mostrar.
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
