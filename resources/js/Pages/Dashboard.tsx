import React from 'react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head, Link } from '@inertiajs/react';

//import Cronograma from '@/Components/dashboard/Cronograma';
//import Progress from '@/Components/card_estadisticas/Progress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
//import { CalendarProvider } from '@/context/CalendarContext/CalendarContext';
//import { ProgressProvider } from '@/context/ProgressContext';
//import FadeInSection from '@/Components/FadeInSection';
import { Notifications } from '@/components/dashboard/Notifications';
import FadeInSection from '@/components/fade-in-section';
import Progress from '@/components/card_estadisticas/Progress';
import Planear from '@/components/cicloPHVA/planear';
import { Actividad } from '@/types/types';
import Hacer from '@/components/cicloPHVA/hacer';
import Actuar from '@/components/cicloPHVA/actuar';
import Verificar from '@/components/cicloPHVA/verificar';
import Cronograma from '@/components/calendar/Cronograma';
import { CalendarProvider } from '@/context/CalendarContext';
import Documentacion from '@/components/documentacion/documentacion';
//import Documentacion from '@/Components/documentacion/Documentacion';


interface PlanearProps {
    actividadesPlanear: Actividad[];
    actividadesVerificar: Actividad[];
    progreso: { [key: string]: number };
}


export default function Dashboard({ actividadesPlanear, actividadesVerificar,progreso }: PlanearProps) {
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
                        </div>
                        {/* Tabs */}
                        <Tabs defaultValue="general" className="space-y-4">
                            <TabsList>
                                <TabsTrigger value="general">General</TabsTrigger>
                                <TabsTrigger value="documentacion">Documentación</TabsTrigger>
                            </TabsList>

                            {/* General */}
                            <TabsContent value="general" className="space-y-4">
                                <Progress   progreso={progreso}/>
                                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                                    <Card className="col-span-1 lg:col-span-4 bg-white">
                                        <CardHeader>
                                            <CardTitle>Cronograma</CardTitle>
                                        </CardHeader>
                                        <CardContent className="grid grid-cols-1 md:grid-cols-7 gap-3">
                                            <Notifications className="col-span-1 md:col-span-3" />
                                            <CalendarProvider>
                                                <Cronograma className="col-span-1 md:col-span-4 bg-[#F7F9FB]" />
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
                                                        <Planear actividadesPlanear={actividadesPlanear}/>
                                                         <Hacer />
                                                         <Actuar/>
                                                         <Verificar actividadesVerificar={actividadesVerificar}  />
                                                        </div>
                                                    </div>
                                                    <div className="bg-[#E5ECF6] flex justify-center items-center gap-2 py-2 rounded-md w-1/2">
                                                        <p className="text-gray-400 text-sm">
                                                            ¿Qué es el ciclo PHVA?
                                                        </p>
                                                        <Link
                                                            href="https://www.gerencie.com/ciclo-phva.html"
                                                            className="bg-gray-300 px-1.5 py-1 rounded-lg text-sm"
                                                        >
                                                            Ver más
                                                        </Link>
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
