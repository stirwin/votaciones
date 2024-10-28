// components/calendar/ShowEvents.tsx

import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useCalendar } from '@/context/CalendarContext';
import axios from 'axios';
import { toast } from 'react-hot-toast';

export default function ShowEvents() {
    const { selectedEvent, setSelectedEvent, selectedActividad, dispatchCalEvent } = useCalendar();

    const handleDelete = async () => {
        if (!selectedEvent?.id) return;

        const confirmDelete = window.confirm('¿Estás seguro de que deseas eliminar este cronograma?');
        if (!confirmDelete) return;

        try {
            await axios.delete(`/api/cronogramas/${selectedEvent.id}`);
            toast.success('Cronograma eliminado correctamente.');

            // Eliminar del estado global
            dispatchCalEvent({ type: 'delete', payload: { id: selectedEvent.id } });

            // Cerrar el modal
            setSelectedEvent(null);
        } catch (error) {
            console.error('Error al eliminar el cronograma:', error);
            toast.error('Hubo un error al eliminar el cronograma.');
        }
    };

    return (
        <Dialog open={!!selectedEvent} onOpenChange={() => setSelectedEvent(null)}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{selectedEvent?.title}</DialogTitle>
                </DialogHeader>
                <div className="flex flex-col gap-4">
                    <Separator />
                    <h1 className='font-semibold'>{selectedActividad?.nombre}</h1>
                    <Separator />

                    <p className='text-muted-foreground'>
                        <strong>Ciclo:</strong> 
                        <span className="bg-gray-100 text-gray-800 border font-medium me-2 px-2.5 py-0.5 rounded">
                            {selectedEvent?.cicloPHVA}
                        </span>
                    </p>
                    <p className='text-muted-foreground'>
                        <strong>Descripción:</strong> {selectedEvent?.description}
                    </p>
                    <p className='text-muted-foreground'>
                        <strong>Fecha de Inicio:</strong> 
                        <span className="bg-green-100 text-green-800 text-xs font-medium me-2 px-2.5 py-0.5 rounded">
                            {selectedEvent?.fecha_inicio}
                        </span>
                    </p>
                    <p className='text-muted-foreground'>
                        <strong>Fecha de Fin:</strong>  
                        <span className="bg-yellow-100 text-yellow-800 text-xs font-medium me-2 px-2.5 py-0.5 rounded">
                            {selectedEvent?.fecha_fin}
                        </span>
                    </p>
                </div>
                <div className="flex justify-between mt-4">
                    <Button variant="destructive" onClick={handleDelete}>
                        Eliminar
                    </Button>
                    <Button onClick={() => setSelectedEvent(null)}>
                        Cerrar
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
