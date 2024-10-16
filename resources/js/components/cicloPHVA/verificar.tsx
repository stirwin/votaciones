import React, { useState } from 'react';

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Upload } from 'lucide-react';
import { Actividad } from '@/types/types';

interface VerificarProps {
    actividadesVerificar: Actividad[];
}
  

export default function Verificar({ actividadesVerificar }: VerificarProps) {
    return (
        <div>
            <Dialog>
                
            <DialogTrigger asChild>
                    <div className="h-[140px] w-[143px] bg-[#C9DCF2] flex justify-center items-center rounded-br-[60px] hover:text-lg cursor-pointer transition-all ease-out duration-200">
                        <p className="font-medium">Verificar</p>
                    </div>
                </DialogTrigger>

                <DialogContent className="sm:max-w-[1125px] max-h-[90vh] overflow-auto">
                    <DialogHeader>
                        <DialogTitle>Verificar</DialogTitle>
                        <DialogDescription>Actividades de este ciclo:</DialogDescription>
                    </DialogHeader>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {actividadesVerificar.map((activity) => (
                            <Card key={activity.id} className="mb-4">
                                <CardHeader className="py-2">
                                    <CardTitle>
                                        <p className="font-medium text-base mb-2">
                                            {activity.nombre}
                                        </p>
                                        <p className='text-muted-foreground text-sm'> {activity.descripcion}</p>
                                    </CardTitle>
                                    <div className="w-1/2">
                                        <span className="bg-[#FF7979] bg-opacity-10 text-[#FF7979] text-xs p-1 rounded-md truncate">
                                            {activity.responsables}
                                        </span>
                                    </div>
                                </CardHeader>

                                <CardContent className="flex justify-between items-center px-10 mb-2">
                                    <Progress
                                        value={activity.realizada ? 100 : 0}
                                        className="w-[60%] h-1"
                                        indicatorColor={activity.realizada ? "bg-green-500" : "bg-red-500"}
                                    />
                                    <Checkbox
                                        id={`checkbox-${activity.id}`}
                                        checked={activity.realizada}
                                        onChange={() => {}}
                                    />
                                </CardContent>

                                <CardFooter className="flex justify-between mb-0 py-2">
                                    <span className="bg-secondary p-2 text-xs text-[#888DA7] rounded-md">
                                        {activity.created_at ? new Date(activity.created_at).toLocaleDateString() : "Sin fecha"}
                                    </span>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}
