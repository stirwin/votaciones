import React, { useState } from 'react';
import { Inertia } from '@inertiajs/inertia';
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
import { Checkbox } from '@/components/ui/checkbox';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function Verificar({ actividadesVerificar }) {
    const [actividades, setActividades] = useState(actividadesVerificar);

    const handleCheckboxChange = async (actividadId, checked) => {
        const semestre = 'Semestre I'; // Ajusta según corresponda

        // Actualizar el estado local
        setActividades((prevActividades) =>
            prevActividades.map((actividad) =>
                actividad.id === actividadId
                    ? { ...actividad, progresoUsuario: { realizado: checked } }
                    : actividad
            )
        );

        try {
            const response = await axios.post('/api/actividad-semestre/update', {
              actividad_id: actividadId,
              realizado: checked,
            });
        
            if (response.data.success) {
              toast.success(response.data.message);
              console.log('Actividad actualizada correctamente.');
            } else {
              throw new Error(response.data.message || 'Error en la actualización');
            }
          } catch (error) {
            toast.error('Error al actualizar la actividad.');
            console.error('Error:', error);
          }
    };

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

                    <div className="grid grid-cols-1  gap-4">
                        {actividades.map((activity) => {
                            const realizada = activity.progresoUsuario
                                ? activity.progresoUsuario.realizado
                                : false;

                            return (
                                <Card key={activity.id} className="mb-4">
                                    <CardHeader className="py-2">
                                        <CardTitle>
                                            <p className="font-medium text-base mb-2">
                                                {activity.nombre}{activity.id}
                                            </p>
                                            <p className='text-muted-foreground text-sm'>
                                                {activity.descripcion}
                                            </p>
                                        </CardTitle>
                                        <div className="w-1/2">
                                            <span className="bg-[#FF7979] bg-opacity-10 text-[#FF7979] text-xs p-1 rounded-md truncate">
                                                {activity.responsables}
                                            </span>
                                        </div>
                                    </CardHeader>

                                    <CardContent className="flex justify-between items-center px-10 mb-2">
                                        <Progress
                                            value={realizada ? 100 : 0}
                                            className="w-[60%] h-1"
                                            indicatorColor={realizada ? "bg-green-500" : "bg-red-500"}
                                        />
                                        <Checkbox
                                            id={`checkbox-${activity.id}`}
                                            checked={realizada}
                                            onCheckedChange={(checked) => handleCheckboxChange(activity.id, checked)}
                                        />
                                    </CardContent>

                                    <CardFooter className="flex justify-between mb-0 py-2">
                                        {activity.fecha_inicio ? (
                                            <span className="bg-secondary p-2 text-xs text-[#888DA7] rounded-md">
                                               Inicia: {new Date(activity.fecha_inicio).toLocaleDateString()}
                                            </span>
                                        ) : (
                                            <span className="text-xs text-gray-400">Sin fecha de inicio</span>
                                        )}
                                        {activity.fecha_fin ? (
                                            <span className="bg-secondary p-2 text-xs text-[#888DA7] rounded-md">
                                              Termina:  {new Date(activity.fecha_fin).toLocaleDateString()}
                                            </span>
                                        ) : (
                                            <span className="text-xs text-gray-400">Sin fecha de fin</span>
                                        )}
                                    </CardFooter>
                                </Card>
                            );
                        })}
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}
