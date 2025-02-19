import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head, Link } from '@inertiajs/react';
import { Inertia } from '@inertiajs/inertia';

// Importar componentes de Ciclo PHVA (se asume que ya están creados)
import Planear from '@/components/cicloPHVA/planear';
import Verificar from '@/components/cicloPHVA/verificar';
import Hacer from '@/components/cicloPHVA/hacer';
import Actuar from '@/components/cicloPHVA/actuar';
import Documentacion from '@/components/documentacion/documentacion';
import { Notifications } from '@/components/dashboard/Notifications';
import { CalendarProvider } from '@/context/CalendarContext';
import Cronograma from '@/components/calendar/Cronograma';

// Importar componentes UI para estructurar la vista
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Progress from '@/components/card_estadisticas/Progress';
import { Actividad } from '@/types/types';
import FadeInSection from '@/components/fade-in-section';
import ProgramaSelector from '@/components/dashboard/ProgramaSelector';

interface Programa {
    id: number;
    nombre: string;
    descripcion?: string;
}

interface DashboardProps {
    actividadesPlanear: Actividad[];
    actividadesVerificar: Actividad[];
    progreso: { [key: string]: number };
    programas: Programa[];
    programaActivo: number;
}

export default function Dashboard({ actividadesPlanear, actividadesVerificar, progreso, programas, programaActivo }: DashboardProps) {
    console.log('Programa activo recibido en Dashboard:', programaActivo);
    const [selectedPrograma, setSelectedPrograma] = useState<number>(programaActivo);

    const handleProgramaChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newProgramaId = Number(e.target.value);
        try {
            const response = await axios.post('/cambiar-programa', { programa_id: newProgramaId });
            if (response.data && response.data.success) {
                toast.success(response.data.message || 'Programa actualizado correctamente.');
                setSelectedPrograma(newProgramaId);
                window.location.reload();
            } else {
                toast.error('Error al actualizar el programa.');
            }
        } catch (error) {
            toast.error('Error al actualizar el programa.');
        }
    };

    return (
        <DashboardLayout
            header={
                <h2 className="text-3xl font-bold tracking-tight">Inicio</h2>
            }
        >
            <Head title="Dashboard" />

            <FadeInSection>
                <div className="flex-col md:flex justify-center items-center border rounded">
                    <div className=" w-full flex-1 space-y-4 p-8 pt-6 ">
                        <div className="flex items-center justify-between space-y-2">
                            <h2 className="text-3xl font-bold tracking-tight">Inicio</h2>
                            <ProgramaSelector
                                programas={programas}
                                selectedPrograma={selectedPrograma}
                                onChange={handleProgramaChange}
                            />
                        </div>
                        <Tabs defaultValue="general" className="space-y-4">
                            <TabsList>
                                <TabsTrigger value="general">General</TabsTrigger>
                                <TabsTrigger value="documentacion">Documentación</TabsTrigger>

                            </TabsList>

                            {/* General */}
                            <TabsContent value="general" className="space-y-4">
                                <Progress />
                                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                                    <Card className="col-span-1 lg:col-span-4 bg-white">
                                        <CardHeader>
                                            <CardTitle>Cronograma</CardTitle>
                                        </CardHeader>
                                        <CardContent className="grid grid-cols-1 md:grid-cols-7 gap-3">
                                            <Notifications className="col-span-1 md:col-span-3" />
                                            <CalendarProvider>
                                                <Cronograma className="h-[90%] col-span-1 md:col-span-4 bg-[#F7F9FB]" />
                                            </CalendarProvider>
                                        </CardContent>
                                    </Card>
                                    <Card className="col-span-1 lg:col-span-3 bg-white">
                                        <CardHeader>
                                            <CardTitle>Ciclo PHVA</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="rounded-2xl pt-6 pb-3 px-6">
                                                <div className="flex flex-col justify-center items-center">
                                                    <div className="flex justify-center mb-4">
                                                        <div className="grid grid-cols-2 gap-4">
                                                            <Planear actividadesPlanear={actividadesPlanear} programaActivo={programaActivo} />
                                                            <Hacer />
                                                            <Actuar />
                                                            <Verificar actividadesVerificar={actividadesVerificar} programaActivo={programaActivo} />
                                                        </div>
                                                    </div>
                                                    <div className="bg-[#E5ECF6] flex justify-center items-center gap-2 py-2 rounded-md w-1/2">
                                                        <p className="text-gray-400 text-sm">
                                                            ¿Qué es el ciclo PHVA?
                                                        </p>
                                                        <a
                                                            href="https://tecnologicocomfenalco.edu.co/wp-content/uploads/2021/04/LIBRO-Servicio-una-Variable-de-Calidad.pdf"
                                                            className="bg-gray-300 px-1.5 py-1 rounded-lg text-sm"
                                                            target="_blank" // Abre en una nueva pestaña
                                                            rel="noopener noreferrer" // Mejora la seguridad
                                                        >
                                                            Ver más
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            </TabsContent>

                            {/* Documentación */}
                            <TabsContent value="documentacion">
                                <Documentacion />
                            </TabsContent>
                        </Tabs>
                    </div>
                </div>
            </FadeInSection>

        </DashboardLayout>
    );
}
