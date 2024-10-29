import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import axios from 'axios';
import toast from 'react-hot-toast';
import HacerLayout from '@/Layouts/HacerLayout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CalendarIcon, Upload, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

export default function HacerID({ actividad, actividadSemestres, cronograma }) {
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
            });

            if (response.data.success) {
                toast.success(response.data.message);
            } else {
                throw new Error(response.data.message || 'Error en la actualización');
            }
        } catch (error) {
            toast.error('Error al actualizar la actividad.');
            // Revert the state if there's an error
            setSemestres(prevSemestres =>
                prevSemestres.map(s =>
                    s.semestre === semestre ? { ...s, realizado: !checked } : s
                )
            );
        }
    };

    const handleFileUpload = (semestre, file) => {
        // Implementar lógica de carga de archivos
        console.log(`Archivo subido para ${semestre}:`, file);
        toast.success(`Archivo subido para ${semestre}`);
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
                            <Badge variant={completionRate === 100 ? "success" : "secondary"}>
                                {completionRate === 100 ? "Completado" : "Pendiente"}
                            </Badge>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-4">
                            <div className="flex items-center">
                                <CalendarIcon className="w-4 h-4 mr-1" />
                                <span>Inicio: {fechaInicio }</span>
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
                                            {s.archivo ? s.archivo : 'No subido'}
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
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Button variant="outline" size="sm" className="ml-2" onClick={() => document.getElementById(`file-upload-${s.semestre}`).click()}>
                                                <Upload className="w-4 h-4 mr-1" />
                                                Subir Archivo
                                            </Button>
                                            <input
                                                id={`file-upload-${s.semestre}`}
                                                type="file"
                                                className="hidden"
                                                onChange={e => handleFileUpload(s.semestre, e.target.files[0])}
                                            />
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