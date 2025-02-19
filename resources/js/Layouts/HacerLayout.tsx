import React, { useEffect } from 'react';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { PropsWithChildren } from 'react';
import DashboardLayout from './DashboardLayout';
import Cards_hacer from '@/components/card_estadisticas/Cards_hacer';
import { usePage } from '@inertiajs/react';
import { Separator } from '@/components/ui/separator';
import { Inertia } from '@inertiajs/inertia';

export default function HacerLayout({ children }: PropsWithChildren) {
    const { url } = usePage();

    // Determina si estamos en la vista del ID específico de una actividad en base a la URL
    const isActivityView = /\/dashboard\/ciclophva\/hacer\/\d+/.test(url);

    useEffect(() => {
        const onPageShow = (event: PageTransitionEvent) => {
            // Si la página viene del cache del navegador (bfcache), se forzará una recarga
            if (event.persisted) {
                // No es necesario preservar el estado, queremos datos frescos
                Inertia.reload({ preserveState: false, preserveScroll: true });
            }
        };

        window.addEventListener('pageshow', onPageShow);
        return () => window.removeEventListener('pageshow', onPageShow);
    }, []);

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
                                    <BreadcrumbLink href="/dashboard/ciclophva/hacer">Hacer</BreadcrumbLink>
                                </BreadcrumbItem>
                                {isActivityView && (
                                    <>
                                        <BreadcrumbSeparator />
                                        <BreadcrumbItem>
                                            <BreadcrumbPage>Actividad ID</BreadcrumbPage>
                                        </BreadcrumbItem>
                                    </>
                                )}
                            </BreadcrumbList>
                        </Breadcrumb>
                        <h2 className="text-3xl font-bold tracking-tight">
                            Hacer
                        </h2>
                    </div>
                    <Cards_hacer />
                    <Separator className="my-6" />
                </div>
            </DashboardLayout>
            {children}
        </>
    );
}
