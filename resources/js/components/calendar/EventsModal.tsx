import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCalendar } from '@/context/CalendarContext';
import dayjs from 'dayjs';
import axios from 'axios';
import { toast } from 'react-hot-toast';

export default function EventsModal() {
  const { daySelected, setShowEventModal, selectedEvent, setSelectedEvent, dispatchCalEvent } = useCalendar();
  const [formData, setFormData] = useState({
    fecha_inicio: selectedEvent ? selectedEvent.fecha_inicio : daySelected.format('YYYY-MM-DD'),
    fecha_fin: selectedEvent ? selectedEvent.fecha_fin : daySelected.format('YYYY-MM-DD'),
    actividad_id: selectedEvent ? selectedEvent.id : '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await axios.post('/api/cronograma', {
        actividad_id: formData.actividad_id,
        fecha_inicio: formData.fecha_inicio,
        fecha_fin: formData.fecha_fin,
      });

      const newCronograma = response.data;

      dispatchCalEvent({ type: 'push', payload: newCronograma });

      toast.success('Cronograma guardado correctamente.');
      setShowEventModal(false);
    } catch (error) {
      console.error('Error guardando el cronograma:', error);
      toast.error('Hubo un error al guardar el cronograma.');
    }
  };

  const handleCancel = () => {
    setShowEventModal(false);
    setSelectedEvent(null);
  };

  return (
    <Dialog open={true} onOpenChange={setShowEventModal}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{selectedEvent ? 'Editar Cronograma' : 'Crear Cronograma'}</DialogTitle>
          <DialogDescription>
            {selectedEvent
              ? 'Edita la fecha de inicio y fin para esta actividad.'
              : 'Asigna una fecha de inicio y fin para esta actividad.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <Input
              aria-label="Fecha de inicio"
              type="date"
              name="fecha_inicio"
              value={formData.fecha_inicio}
              onChange={handleInputChange}
              required
            />

            <Input
              aria-label="Fecha de fin"
              type="date"
              name="fecha_fin"
              value={formData.fecha_fin}
              onChange={handleInputChange}
              required
            />

            <Input
              aria-label="ID de Actividad"
              type="text"
              name="actividad_id"
              value={formData.actividad_id}
              onChange={handleInputChange}
              required
              disabled={!!selectedEvent} // Deshabilitar si se está editando
            />
          </div>

          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={handleCancel}>Cancelar</Button>
            <Button type="submit" variant="default">Guardar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
