import React from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Head, Link } from '@inertiajs/react';
import { Eye } from 'lucide-react';
import HacerLayout from '@/Layouts/HacerLayout';
import { Actividad } from '@/types/types';
import { Separator } from '@/components/ui/separator';
import Cards_hacer from '@/components/card_estadisticas/Cards_hacer';


interface HacerProps {
    actividadesHacer: Actividad[];
}

export default function Hacer({ actividadesHacer }: HacerProps) {
    return (
        <>
            <HacerLayout>
                <div className="pt-8 px-12">
                    <h2 className="text-3xl font-bold tracking-tight">Hacer</h2>
                    <Cards_hacer />
                    <Separator className='my-6' />
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 px-14'>
                    {actividadesHacer && actividadesHacer.length > 0 ? (
                        actividadesHacer.map((activity) => (
                            <Card key={activity.id} className="mb-4">
                                <CardHeader className='py-2'>
                                    <CardTitle>
                                        <p className="font-medium text-base truncate">{activity.nombre}</p>
                                    </CardTitle>
                                    <div className='w-1/2'>
                                        <span className='bg-[#FF7979] bg-opacity-10 text-[#FF7979] text-xs p-1 rounded-md truncate'>{activity.responsables}</span>
                                    </div>
                                </CardHeader>

                                <CardContent className='flex justify-between items-center px-10 mb-2'>
                                    <Progress value={50} className="w-[60%] h-1" indicatorColor="" />
                                </CardContent>

                                <CardFooter className="flex justify-between mb-0 py-2">
                                    <span className='bg-secondary p-2 text-xs text-[#888DA7] rounded-md'>
                                        {activity.created_at ? new Date(activity.created_at).toLocaleDateString() : 'Sin fecha'}
                                    </span>
                                    <Button asChild variant={"outline"} className="gap-2 text-sm text-muted-foreground">
                                        <Link href={route('ciclophva.hacer.id', activity.id)}>
                                            Ver más<Eye className='w-4 h-4' />
                                        </Link>
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))
                    ) : (
                        <p>No hay actividades disponibles.</p>
                    )}
                </div>
            </HacerLayout>
        </>
    );
}
