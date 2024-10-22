import BigCalendar from '@/components/calendar/BigCalendar'
import SmallCalendar from '@/components/calendar/SmallCalendar'
import Progress from '@/components/card_estadisticas/Progress'
import { Notifications } from '@/components/dashboard/Notifications'
import FadeInSection from '@/components/fade-in-section'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { CalendarProvider, useCalendar } from '@/context/CalendarContext'

import DashboardLayout from '@/Layouts/DashboardLayout'
import { getMonth } from '@/lib/calendar_utils'
import { Head, Link } from '@inertiajs/react'
import dayjs from 'dayjs'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import React, { Suspense, useEffect, useState } from 'react'

export default function Index() {

    return (
        <DashboardLayout
            header={
                <h2 className="text-3xl font-bold tracking-tight">Cronogramas</h2>
            }
        >
            <Head title="Cronogramas" />

            <FadeInSection>
                <CalendarProvider>


                    <div className='px-8 pt-8'>
                        <div className="flex flex-col items-start justify-between space-y-2 mb-3">
                            <Breadcrumb>
                                <BreadcrumbList>
                                    <BreadcrumbItem>
                                        <BreadcrumbLink><Link href={route('dashboard')}>Inicio</Link></BreadcrumbLink>
                                    </BreadcrumbItem>
                                    <BreadcrumbSeparator />
                                    <BreadcrumbItem>
                                        <BreadcrumbPage>Cronograma</BreadcrumbPage>
                                    </BreadcrumbItem>

                                </BreadcrumbList>
                            </Breadcrumb>
                            <h2 className="text-3xl font-bold tracking-tight">Cronograma</h2>
                        </div>
                        <Progress />
                    </div>
                    <div className='px-8 pt-7'>
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 space-x-8">
                            <Card className='p-2 col-span-1 md:col-span-1 lg:col-span-2'>
                                <CardContent>
                                    <div>
                                        <SmallCalendar />

                                        <Suspense fallback={<div className='flex flex-col gap-y-3'>

                                            <Skeleton className="h-4 w-[250px]" />
                                            <Skeleton className="h-4 w-[300px]" />
                                            <Skeleton className="h-4 w-[250px]" />
                                            <Skeleton className="h-4 w-[200px]" />
                                        </div>}>
                                            <Notifications />
                                        </Suspense>

                                    </div>
                                </CardContent>
                            </Card>
                            <BigCalendar />
                        </div>
                    </div>
                </CalendarProvider>
            </FadeInSection>


        </DashboardLayout>

    )
}
