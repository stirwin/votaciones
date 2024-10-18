import React from 'react';

//import CardsHacer from '@/components/card_estadisticas/CardsHacer';
import { Separator } from '@/components/ui/separator';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { PropsWithChildren } from 'react';
import DashboardLayout from './DashboardLayout';

export default function ActuarLayout({ children }: PropsWithChildren) {


    return (
        <>
            <DashboardLayout>
                <div className='pt-8 px-8 flex flex-col justify-center w-full '>
                    <div className="flex flex-col items-start justify-between space-y-2 mb-3">
                        <Breadcrumb>
                            <BreadcrumbList>
                                <BreadcrumbItem>
                                    <BreadcrumbLink href="/dashboard">Inicio</BreadcrumbLink>
                                </BreadcrumbItem>
                                <BreadcrumbSeparator />
                                <BreadcrumbItem>
                                    <BreadcrumbLink href="/dashboard/ciclophva/actuar">Actuar</BreadcrumbLink>
                                </BreadcrumbItem>

                                <>
                                    <BreadcrumbSeparator />
                                    <BreadcrumbItem>
                                        <BreadcrumbPage>actividad id</BreadcrumbPage>
                                    </BreadcrumbItem>
                                </>

                            </BreadcrumbList>
                        </Breadcrumb>
                        <h2 className="text-3xl font-bold tracking-tight">Actuar</h2>
                    </div>
                    {/*<Cards_hacer /> */}
                    <Separator className="my-6" />
                </div>
            </DashboardLayout>
            {children}

        </>
    );
}
