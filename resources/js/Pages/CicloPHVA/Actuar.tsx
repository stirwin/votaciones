import React, { useEffect, useState } from 'react';
import { Link, Head, usePage } from '@inertiajs/react';
import Chat from '@/components/Chat';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { FileText, CheckCircle, XCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"

import { Skeleton } from '@/components/ui/skeleton';
import FadeInSection from '@/components/fade-in-section';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ActuarLayout from '@/Layouts/ActuarLayout';
import BarrasActuar from '@/components/cicloPHVA/estadisticas actuar/BarrasActuar';
import { SemestresRealizados } from '@/components/cicloPHVA/estadisticas actuar/SemestresRealizados';
import { CantActividades } from '@/components/cicloPHVA/estadisticas actuar/CantActividades';
import Cards_Actuar from '@/components/card_estadisticas/cards_actuar';
import { Separator } from '@radix-ui/react-separator';

const Actuar = () => {

    const { actividadesActuar, resumenes } = usePage().props;

    // Manejo de errores si no se encuentra la actividad o los resúmenes
    if (!actividadesActuar) {
        return <div>No se encontró la actividad.</div>;
    }

    if (!resumenes || resumenes.length === 0) {
        return <div>No hay resúmenes disponibles.</div>;
    }



    return (
        <ActuarLayout>

            <Head title="Actuar" />

            <div className="">
                <Tabs defaultValue="documento" className="flex flex-col justify-center space-y-4 items-center">
                    <TabsList className="w-auto">
                        <TabsTrigger value="documento">Documento</TabsTrigger>
                        <TabsTrigger value="grafica">Estadisticas</TabsTrigger>
                    </TabsList>
                    <TabsContent value="documento" className="w-full p-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Resúmenes por Programa */}
                            <div className="md:col-span-1">
                                <Card className="h-full">
                                    <CardHeader>
                                        <CardTitle className="text-lg font-semibold">Resúmenes por Programa</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <ScrollArea className="h-[calc(100vh-200px)]">
                                            {resumenes.map((resumen) => (
                                                <Card key={resumen.programa_id} className="mb-4">
                                                    <CardHeader>
                                                        <CardTitle className="text-sm font-medium">{resumen.programa}</CardTitle>
                                                    </CardHeader>
                                                    <CardContent>
                                                        <div className="flex items-center justify-between text-sm">
                                                            <span className="flex items-center">
                                                                <FileText className="mr-2 h-4 w-4" />
                                                                Archivo:
                                                            </span>
                                                            <Badge variant={resumen.archivo ? "default" : "secondary"}>
                                                                {resumen.archivo ? "Disponible" : "No disponible"}
                                                            </Badge>
                                                        </div>
                                                        <div className="flex items-center justify-between mt-2 text-sm">
                                                            <span className="flex items-center">
                                                                {resumen.realizado ? (
                                                                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                                                                ) : (
                                                                    <XCircle className="mr-2 h-4 w-4 text-red-500" />
                                                                )}
                                                                Realizado:
                                                            </span>
                                                            <Badge variant={resumen.realizado ? "default" : "destructive"}>
                                                                {resumen.realizado ? "Sí" : "No"}
                                                            </Badge>
                                                        </div>
                                                    </CardContent>
                                                </Card>
                                            ))}
                                        </ScrollArea>
                                    </CardContent>
                                </Card>
                            </div>

                            {/* Documento generado por IA */}
                            <div className="md:col-span-2">
                                <Card className="h-full">
                                    <CardHeader>
                                        <CardTitle className="text-lg font-semibold">Documento Generado</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <ScrollArea className="h-[calc(100vh-200px)]">
                                            <div className="p-4">
                                                <Chat />
                                            </div>
                                        </ScrollArea>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </TabsContent>
                    <TabsContent value="grafica" className="space-y-4 px-36 py-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            <BarrasActuar />
                            <SemestresRealizados />
                            <CantActividades />

                        </div>
                        {/* <div className="grid grid-cols-1 h-96 ">
                          <CanActividadesMes /> 
                        </div>*/}
                    </TabsContent>
                </Tabs>
            </div>
        </ActuarLayout>
    );
};

export default Actuar;
