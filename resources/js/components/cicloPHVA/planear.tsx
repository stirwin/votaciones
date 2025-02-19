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
import { FileText, Trash2, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Actividad } from '@/types/types';


// Definición de props para el componente, incluyendo el programa activo
interface PlanearProps {
    actividadesPlanear: Actividad[];
    programaActivo: number;
}

export default function Planear({ actividadesPlanear, programaActivo }: PlanearProps) {
    const [actividades, setActividades] = useState(actividadesPlanear);
    console.log('Programa activo recibido en Planear:', programaActivo);

    const handleCheckboxChange = async (actividadId: number, checked: boolean) => {
        try {
            const response = await axios.post('/api/actividad-semestre/update', {
                actividad_id: actividadId,
                realizado: checked,
                //enviar el id del programa activo
                programa_id: programaActivo,
            });

            if (response.data.success) {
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

    const handleFileUpload = async (actividadId: number, file: File, semestre = "General") => {
        if (!file) return;

        if (file.type !== 'application/pdf') {
            toast.error('Solo se permiten archivos PDF.');
            return;
        }

        const formData = new FormData();
        formData.append('actividad_id', actividadId.toString());
        formData.append('archivo', file);
        formData.append('semestre', semestre);  //enviar el semestre
        formData.append('programa_id', programaActivo.toString());

        try {
            const response = await axios.post('/api/actividad-semestre/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            if (response.data.success) {
                setActividades((prevActividades) =>
                    prevActividades.map((actividad) =>
                        actividad.id === actividadId
                            ? { ...actividad, progresoUsuario: { ...actividad.progresoUsuario, archivo: response.data.filePath } }
                            : actividad
                    )
                );
                toast.success('Archivo subido correctamente.');
            } else {
                throw new Error(response.data.message || 'Error en la carga del archivo');
            }
        } catch (error) {
            toast.error('Error al subir el archivo.');
        }
    };

    const handleFileDelete = async (actividadId: number) => {
        const confirmDelete = window.confirm('¿Estás seguro de que quieres eliminar este archivo?');
        if (!confirmDelete) return;

        try {
        const response = await axios.delete(`/api/actividad-semestre/delete/${actividadId}/General`);

            if (response.data.success) {
                setActividades((prevActividades) =>
                    prevActividades.map((actividad) =>
                        actividad.id === actividadId
                            ? { ...actividad, progresoUsuario: { ...actividad.progresoUsuario, archivo: null } }
                            : actividad
                    )
                );
                toast.success('Archivo eliminado correctamente.');
            } else {
                throw new Error(response.data.message || 'Error al eliminar el archivo');
            }
        } catch (error) {
            toast.error('Error al eliminar el archivo.');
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
                            const archivoSubido = activity.progresoUsuario && activity.progresoUsuario.archivo;

                            return (
                                <Card key={activity.id} className="mb-4 border border-gray-200 rounded-lg">
                                    <CardHeader className="py-2">
                                        <CardTitle>
                                            <p className="font-medium text-base mb-2">{activity.nombre} {activity.id}</p>
                                            <p className="text-muted-foreground text-sm">{activity.descripcion}</p>
                                        </CardTitle>
                                        <div className="w-1/2">
                                            <span className="bg-[#FF7979] bg-opacity-10 text-[#FF7979] text-xs p-1 rounded-md truncate">
                                                {activity.responsables}
                                            </span>
                                        </div>
                                    </CardHeader>

                                    <CardContent className="pt-0">
                                        <div className="flex justify-between items-center px-3 space-y-4">
                                            <Progress value={realizada ? 100 : 0} className="w-[60%] h-1" />
                                            <Checkbox
                                                id={`checkbox-${activity.id}`}
                                                checked={realizada}
                                                onCheckedChange={(checked) => 
                                                    handleCheckboxChange(activity.id, checked)
                                                }
                                            />
                                        </div>
                                        {/* Fechas de Inicio y Fin */}
                                        <div className="flex justify-between items-center px-3 space-y-4">
                                            {activity.fecha_inicio ? (
                                                <span className="bg-secondary p-2 text-xs text-[#888DA7] rounded-md">
                                                    Inicia: {new Date(activity.fecha_inicio).toLocaleDateString()}
                                                </span>
                                            ) : (
                                                <span className="text-xs text-gray-400">Sin fecha de inicio</span>
                                            )}
                                            {activity.fecha_fin ? (
                                                <span className="bg-secondary p-2 text-xs text-[#888DA7] rounded-md">
                                                    Termina: {new Date(activity.fecha_fin).toLocaleDateString()}
                                                </span>
                                            ) : (
                                                <span className="text-xs text-gray-400">Sin fecha de fin</span>
                                            )}
                                        </div>

                                    </CardContent>

                                    <CardFooter className="flex justify-between items-center mb-0 py-2">
                                        <div className="w-full flex justify-between items-center">
                                            {archivoSubido ? (
                                                <>
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        asChild
                                                        className="text-blue-500 hover:text-blue-600"
                                                    >
                                                        <a
                                                            href={`/storage/${archivoSubido}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                        >
                                                            <FileText className="w-4 h-4 mr-2" />
                                                            Ver Archivo
                                                        </a>
                                                    </Button>
                                                    <Button
                                                        variant="destructive"
                                                        size="sm"
                                                        onClick={() => handleFileDelete(activity.id)}
                                                    >
                                                        <Trash2 className="w-4 h-4 mr-2" />
                                                        Eliminar
                                                    </Button>
                                                </>
                                            ) : (
                                                <div className="w-full">
                                                    <label
                                                        htmlFor={`file-upload-${activity.id}`}
                                                        className="cursor-pointer text-muted-foreground justify-center border p-2 rounded text-sm hover:bg-gray-200 transition flex items-center gap-1"
                                                    >
                                                        <Upload className="w-4 h-4" />
                                                        <span>Subir Archivo</span>
                                                    </label>
                                                    <input
                                                        id={`file-upload-${activity.id}`}
                                                        type="file"
                                                        accept="application/pdf"
                                                        className="hidden"
                                                        onChange={(e) => handleFileUpload(activity.id, e.target.files[0])}
                                                    />
                                                </div>
                                            )}
                                        </div>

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
