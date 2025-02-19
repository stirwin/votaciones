import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import axios from 'axios';
import toast from 'react-hot-toast';
import HacerLayout from '@/Layouts/HacerLayout';
import {
    Card, CardHeader, CardTitle, CardDescription,
    CardContent, CardFooter
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
    CalendarIcon, Upload, CheckCircle, XCircle, Trash2, FileText
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Table, TableBody, TableCell, TableHead,
    TableHeader, TableRow
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

export default function HacerID({ actividad, actividadSemestres, cronograma, programaActivo }) {
    console.log("Programa Activo en HacerID.tsx:", programaActivo);

    const [semestres, setSemestres] = useState(actividadSemestres);

    const handleCheckboxChange = async (semestre, checked) => {
        setSemestres(prevSemestres =>
            prevSemestres.map(s =>
                s.semestre === semestre ? { ...s, realizado: checked } : s
            )
        );

        try {
            const response = await axios.post('/api/actividad-semestre/update', {
                actividad_id: actividad.id,
                realizado: checked,
                semestre: semestre,
                programa_id: programaActivo,
            });

            if (response.data.success) {
                toast.success(response.data.message);
            } else {
                throw new Error(response.data.message || 'Error en la actualización');
            }
        } catch (error) {
            toast.error('Error al actualizar la actividad.');
            setSemestres(prevSemestres =>
                prevSemestres.map(s =>
                    s.semestre === semestre ? { ...s, realizado: !checked } : s
                )
            );
        }
    };

    const handleFileUpload = async (semestre, file) => {
        if (!file) return;

        if (file.type !== 'application/pdf') {
            toast.error('Solo se permiten archivos PDF.');
            return;
        }

        const formData = new FormData();
        formData.append('actividad_id', actividad.id);
        formData.append('semestre', semestre);
        formData.append('programa_id', programaActivo);
        formData.append('archivo', file);

        try {
            const response = await axios.post('/api/actividad-semestre/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            if (response.data.success) {
                setSemestres(prevSemestres =>
                    prevSemestres.map(s =>
                        s.semestre === semestre ? { ...s, archivo: response.data.filePath } : s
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

    const handleFileDelete = async (semestre) => {
        const confirmDelete = window.confirm('¿Estás seguro de que quieres eliminar este archivo?');
        if (!confirmDelete) return;
    
        try {
            const response = await axios.delete(`/api/actividad-semestre/delete/${actividad.id}/${encodeURIComponent(semestre)}?programa_id=${programaActivo}`);
    
            if (response.data.success) {
                setSemestres(prevSemestres =>
                    prevSemestres.map(s =>
                        s.semestre === semestre ? { ...s, archivo: null } : s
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

    const totalSemestres = semestres.length;
    const semestresCompletados = semestres.filter(s => s.realizado).length;
    const completionRate = (semestresCompletados / totalSemestres) * 100;

    // Formatear las fechas
    const fechaInicio = cronograma && cronograma.fecha_inicio
        ? new Date(cronograma.fecha_inicio).toLocaleDateString()
        : 'Sin fecha';

    const fechaFin = cronograma && cronograma.fecha_fin
        ? new Date(cronograma.fecha_fin).toLocaleDateString()
        : 'Sin fecha';

    return (
        <HacerLayout>
            <Head title={actividad.nombre} />
            <div className="container mx-auto p-4 space-y-6">
                <Card>
                    <CardHeader>
                        <div className="flex justify-between items-start">
                            <div>
                                <CardTitle className="text-2xl font-bold">{actividad.nombre}</CardTitle>
                                <CardDescription className="mt-2">{actividad.descripcion}</CardDescription>
                            </div>
                            <Badge variant={completionRate === 100 ? "outline" : "secondary"}>
                                {completionRate === 100 ? "Completado" : "Pendiente"}
                            </Badge>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-4">
                            <div className="flex items-center">
                                <CalendarIcon className="w-4 h-4 mr-1" />
                                <span>Inicio: {fechaInicio}</span>
                            </div>
                            <div className="flex items-center">
                                <CalendarIcon className="w-4 h-4 mr-1" />
                                <span>Fin: {fechaFin}</span>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-medium">Progreso</span>
                                <span className="text-sm text-muted-foreground">{`${semestresCompletados} de ${totalSemestres} semestres`}</span>
                            </div>
                            <Progress value={completionRate} className="h-2" />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Semestres</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Semestre</TableHead>
                                    <TableHead>Estado</TableHead>
                                    <TableHead>Archivo</TableHead>
                                    <TableHead>Acciones</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {semestres.map(s => (
                                    <TableRow key={s.semestre}>
                                        <TableCell className="font-medium">{s.semestre}</TableCell>
                                        <TableCell>
                                            {s.realizado ?
                                                <Badge variant="success" className="flex items-center gap-1">
                                                    <CheckCircle className="w-4 h-4" />
                                                    Completado
                                                </Badge> :
                                                <Badge variant="secondary" className="flex items-center gap-1">
                                                    <XCircle className="w-4 h-4" />
                                                    Pendiente
                                                </Badge>
                                            }
                                        </TableCell>
                                        <TableCell>
                                            {s.archivo ? (
                                                <div className="flex items-center space-x-2">
                                                    <Button variant="outline" size="sm" asChild>
                                                        <a
                                                            href={`/storage/${s.archivo}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="flex items-center"
                                                        >
                                                            <FileText className="w-4 h-4 mr-1" />
                                                            Ver Archivo
                                                        </a>
                                                    </Button>
                                                    <Button
                                                        variant="destructive"
                                                        size="sm"
                                                        onClick={() => handleFileDelete(s.semestre)}
                                                    >
                                                        <Trash2 className="w-4 h-4 mr-1" />
                                                        Eliminar
                                                    </Button>
                                                </div>
                                            ) : (
                                                <span>No subido</span>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center space-x-2">
                                                <Switch
                                                    id={`switch-${s.semestre}`}
                                                    checked={s.realizado}
                                                    onCheckedChange={(checked) => handleCheckboxChange(s.semestre, checked)}
                                                />
                                                <Label htmlFor={`switch-${s.semestre}`}>
                                                    {s.realizado ? 'Completado' : 'Marcar como completado'}
                                                </Label>
                                                <Button variant="outline" size="sm" className="ml-2" onClick={() => document.getElementById(`file-upload-${s.semestre}`).click()}>
                                                    <Upload className="w-4 h-4 mr-1" />
                                                    Subir Archivo
                                                </Button>
                                                <input
                                                    id={`file-upload-${s.semestre}`}
                                                    type="file"
                                                    accept="application/pdf"
                                                    className="hidden"
                                                    onChange={e => handleFileUpload(s.semestre, e.target.files[0])}
                                                />
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                    <CardFooter>
                        <p className="text-sm text-muted-foreground">
                            Total de semestres: {totalSemestres} | Completados: {semestresCompletados}
                        </p>
                    </CardFooter>
                </Card>
            </div>
        </HacerLayout>
    );
}
