
import Actuar from "@/components/cicloPHVA/actuar";
import Hacer from "@/components/cicloPHVA/hacer";
import Planear from "@/components/cicloPHVA/planear";
import Verificar from "@/components/cicloPHVA/verificar";
import Cronograma from "@/components/dashboard/Cronograma";
import Progress from "@/components/card_estadisticas/Progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CalendarProvider } from "@/context/CalendarContext/CalendarContext";
import { ProgressProvider } from "@/context/ProgressContext";
import Link from "next/link";
import React from "react";
import CoverParticles from "@/components/cover-particles";

import Generalidades from "@/components/dashboard/tabs-pda/Generalidades";
import Articulación from "@/components/dashboard/tabs-pda/Articulación";
import Estructura from "@/components/dashboard/tabs-pda/Estructura"
import FadeInSection from "@/components/fade-in-section";
import { Notifications } from "@/components/dashboard/Notifications";
import Documentacion from "@/components/documentacion/documentacion";


function DashboardsPage() {

  return (

    <>
      <ProgressProvider>
        <FadeInSection>
          <div className=" flex-col md:flex justify-center items center border rounded">
            <div className="flex-1 space-y-4 p-8 pt-6">
              <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Inicio</h2>
              </div>

              {/*tabs*/}
              <Tabs defaultValue="general" className="space-y-4">
                <TabsList>
                  <TabsTrigger value="general">General</TabsTrigger>
                  <TabsTrigger value="documentacion">Documentación</TabsTrigger>
                </TabsList>

                {/*general*/}
                <TabsContent value="general" className="space-y-4">
                  <Progress />
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                    <Card className="col-span-4 bg-[#fff]">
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
                    <Card className="col-span-3 bg-[#fff]">
                      <CardHeader>
                        <CardTitle>Ciclo PHVA</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className=" rounded-2xl pt-6 pb-3 px-6">
                          <div className="flex flex-col justify-center items-center ">
                            <div className="flex justify-center mb-4">
                              <div className="grid grid-cols-2 gap-4">
                                <Planear />
                                <Hacer />
                                <Actuar />
                                <Verificar />
                              </div>
                            </div>
                            <div className="bg-[#E5ECF6] flex justify-center items-center gap-2 py-2 rounded-md w-1/2 ">
                              <p className="text-gray-400 text-sm">
                                ¿Que es el ciclo PHVA?
                              </p>
                              <Link
                                href={"https:www.gerencie.com/ciclo-phva.html"}
                                className="bg-gray-300 px-1.5 py-1 rounded-lg text-sm"
                              >
                                ver mas
                              </Link>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Documentación */}
                <TabsContent value="documentacion" >
                    <Documentacion />
                </TabsContent>

              </Tabs>
            </div>
          </div>
        </FadeInSection>
      </ProgressProvider>
    </>
  );
}

export default DashboardsPage;
