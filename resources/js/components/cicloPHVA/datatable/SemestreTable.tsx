'use client';

import React, { useState, useTransition } from 'react';
import { markSemesterAsCompleted } from '@/app/actions/semestres/route';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Upload } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface Semestre {
    id: number;
    semestre: string;
    realizada: boolean;
}

interface SemestreTableProps {
    semestres: Semestre[];
}

export default function SemestreTable({ semestres: initialSemestres }: SemestreTableProps) {
    const [semestres, setSemestres] = useState<Semestre[]>(initialSemestres);
    const { toast } = useToast();
    const [isPending, startTransition] = useTransition();
    const [selectedFiles, setSelectedFiles] = useState<{ [key: number]: string }>({});

    const handleCheckboxChange = async (semestreId: number, realizada: boolean) => {
        startTransition(async () => {
            try {
                const result = await markSemesterAsCompleted(semestreId, realizada);
                if (result.success) {
                    setSemestres(prevSemestres =>
                        prevSemestres.map(sem =>
                            sem.id === semestreId ? { ...sem, realizada } : sem
                        )
                    );
                    toast({
                        title: "Éxito",
                        description: `Semestre ${realizada ? 'marcado como realizado' : 'marcado como pendiente'}.`,
                    });
                } else {
                    throw new Error(result.error);
                }
            } catch (error) {
                console.error('Error al actualizar el semestre:', error);
                toast({
                    title: "Error",
                    description: error instanceof Error ? error.message : "No se pudo actualizar el semestre.",
                    variant: "destructive",
                });
            }
        });
    };


    return (
        <Table className='mt-4'>
            <TableCaption>Lista de semestres</TableCaption>
            <TableHeader>
                <TableRow>
                    <TableHead >Semestre</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Acciones</TableHead>
                    <TableHead>Archivos</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {semestres.map(sem => (
                    <TableRow key={sem.id}>
                        <TableCell className="font-medium">{sem.semestre}</TableCell>
                        <TableCell>{sem.realizada ? <><span className="bg-green-100 text-green-800 text-xs font-medium me-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-yellow-300 border border-green-300">Realizada</span></> : <><span className="bg-yellow-100 text-yellow-800 text-xs font-medium me-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-yellow-300 border border-yellow-300">Pendiente</span>
                        </>}</TableCell>
                        <TableCell>
                            <Checkbox
                                checked={sem.realizada}
                                onCheckedChange={(checked) => handleCheckboxChange(sem.id, checked === true)}
                                disabled={isPending}
                            />
                        </TableCell>
                        <TableCell>
                            {/* Input de tipo archivo oculto */}


                            <Button variant="outline" disabled={isPending} className="flex items-center gap-2">
                                <Upload className="w-4 h-4 text-muted-foreground" />
                                
                                 <label htmlFor="prueba" className="cursor-pointer text-muted-foreground">
                                        Cargar
                                        <input
                                            id="prueba" 
                                            type="file"
                                            className="hidden"
                                           
                                        />
                                    </label>
                            </Button>

                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
