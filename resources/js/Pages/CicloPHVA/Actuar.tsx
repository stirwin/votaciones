import React, { useEffect, useState } from 'react';
import { Link, Head } from '@inertiajs/react';
import Chat from '@/components/Chat';
import { Skeleton } from '@/components/ui/skeleton';
import FadeInSection from '@/components/fade-in-section';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ActuarLayout from '@/Layouts/ActuarLayout';
import BarrasActuar from '@/components/cicloPHVA/estadisticas actuar/BarrasActuar';
import { SemestresRealizados } from '@/components/cicloPHVA/estadisticas actuar/SemestresRealizados';
import { CantActividades } from '@/components/cicloPHVA/estadisticas actuar/CantActividades';
//import { BarrasActuar } from '@/components/cicloPHVA/estadisticasActuar/BarrasActuar';
//import { SemestresRealizados } from '@/components/cicloPHVA/estadisticasActuar/SemestresRealizados';
//import { ActividadesRealizadas } from '@/components/cicloPHVA/estadisticasActuar/ActividadesRealizadas';
//import { CantActividades } from '@/components/cicloPHVA/estadisticasActuar/CantActividades';
//import { CanActividadesMes } from '@/components/cicloPHVA/estadisticasActuar/CanActividadesMes';

export default function Actuar({ actividadesActuar }) {
    const [actividadActuar, setActividadActuar] = useState(null);

    useEffect(() => {
        if (actividadesActuar && actividadesActuar.length > 0) {
            setActividadActuar(actividadesActuar[0]);
        }
    }, [actividadesActuar]);

    return (
        <ActuarLayout
          
        >
            <Head title="Actuar" />

            <div className="">
                <Tabs defaultValue="documento" className="flex flex-col justify-center space-y-4 items-center">
                    <TabsList className="w-auto">
                        <TabsTrigger value="documento">Documento</TabsTrigger>
                        <TabsTrigger value="grafica">Estadisticas</TabsTrigger>
                    </TabsList>
                    <TabsContent value="documento" className="px-36">
                        <FadeInSection>
                            <div className="mb-5 rounded-md border shadow-card py-10">
                                <h2 className="mt-10 text-xl font-bold text-center uppercase">
                                    {actividadActuar ? actividadActuar?.nombre : (
                                        <Skeleton className="h-6 w-1/3" />
                                    )}
                                </h2>
                                <div className="px-28 ">
                                    <Chat />
                                </div>
                            </div>
                        </FadeInSection>
                    </TabsContent>
                    <TabsContent value="grafica" className="space-y-4 px-36 py-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                          <BarrasActuar />
                          <SemestresRealizados />  
                          <CantActividades />
                          
                        </div>
                        <div className="grid grid-cols-1 h-96 ">
                           {/* <CanActividadesMes /> */} 
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </ActuarLayout>
    );
}
