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
import { Checkbox } from '@/components/ui/checkbox';
import toast from 'react-hot-toast';
import axios from 'axios';

export default function Planear({ actividadesPlanear }) {
    const [actividades, setActividades] = useState(actividadesPlanear);

    const handleCheckboxChange = async (actividadId, checked) => {
        try {
            const response = await axios.post('/api/actividad-semestre/update', {
                actividad_id: actividadId,
                realizado: checked,
            });

            if (response.data.success) {
                // Actualizar el estado local solo después de una respuesta exitosa
                setActividades((prevActividades) =>
                    prevActividades.map((actividad) =>
                        actividad.id === actividadId
                            ? { ...actividad, progresoUsuario: { ...actividad.progresoUsuario, realizado: checked } }
                            : actividad
                    )
                );
                toast.success(response.data.message);
            } else {
                throw new Error(response.data.message || 'Error en la actualización');
            }
        } catch (error) {
            toast.error('Error al actualizar la actividad.');
        }
    };

    return (
        <div>
            <Dialog>
                <DialogTrigger asChild>
                    <div className="h-[140px] w-[143px] bg-[#FCB3AD] flex justify-center items-center rounded-ss-[60px] hover:text-lg cursor-pointer transition-all ease-out duration-200">
                        <p className="font-medium">Planear</p>
                    </div>
                </DialogTrigger>

                <DialogContent className="sm:max-w-[1125px] max-h-[90vh] overflow-auto">
                    <DialogHeader>
                        <DialogTitle>Planear</DialogTitle>
                        <DialogDescription>Actividades de este ciclo:</DialogDescription>
                    </DialogHeader>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {actividades.map((activity) => {
                            const realizada = activity.progresoUsuario ? activity.progresoUsuario.realizado : false;

                            return (
                                <Card key={activity.id} className="mb-4">
                                    <CardHeader className="py-2">
                                        <CardTitle>
                                            <p className="font-medium text-base mb-2">{activity.nombre}</p>
                                            <p className="text-muted-foreground text-sm">{activity.descripcion}</p>
                                        </CardTitle>
                                        <div className="w-1/2">
                                            <span className="bg-[#FF7979] bg-opacity-10 text-[#FF7979] text-xs p-1 rounded-md truncate">
                                                {activity.responsables}
                                            </span>
                                        </div>
                                    </CardHeader>

                                    <CardContent className="flex justify-between items-center px-10 mb-2">
                                        <Progress value={realizada ? 100 : 0} className="w-[60%] h-1" />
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
