import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCalendar } from '@/context/CalendarContext';
import dayjs from 'dayjs';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { ChevronDown } from 'lucide-react';

export default function EventsModal() {
  const { daySelected, setShowEventModal, selectedEvent, setSelectedEvent, dispatchCalEvent } = useCalendar();
  const [formData, setFormData] = useState({
    fecha_inicio: selectedEvent ? selectedEvent.fecha_inicio : daySelected.format('YYYY-MM-DD'),
    fecha_fin: selectedEvent ? selectedEvent.fecha_fin : daySelected.format('YYYY-MM-DD'),
    actividad_id: selectedEvent ? selectedEvent.id : '',
  });
  const [selectedCiclo, setSelectedCiclo] = useState('');
  const [actividades, setActividades] = useState([]);

  const ciclos = ['PLANEAR', 'HACER', 'VERIFICAR', 'ACTUAR'];

  const handleCicloChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const ciclo = e.target.value;
    setSelectedCiclo(ciclo);

    try {
      const response = await axios.get(`/api/actividades?ciclo=${ciclo}`);
      setActividades(response.data);
    } catch (error) {
      console.error('Error fetching activities:', error);
    }
  };

  const handleActividadChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData({ ...formData, actividad_id: e.target.value });
  };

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

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="fecha_inicio" className="text-sm font-medium text-gray-700">Fecha de inicio</label>
              <Input
                id="fecha_inicio"
                type="date"
                name="fecha_inicio"
                value={formData.fecha_inicio}
                onChange={handleInputChange}
                required
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="fecha_fin" className="text-sm font-medium text-gray-700">Fecha de fin</label>
              <Input
                id="fecha_fin"
                type="date"
                name="fecha_fin"
                value={formData.fecha_fin}
                onChange={handleInputChange}
                required
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="ciclo" className="text-sm font-medium text-gray-700">Ciclo</label>
              <div className="relative">
                <select
                  id="ciclo"
                  value={selectedCiclo}
                  onChange={handleCicloChange}
                  required
                  className="w-full h-10 pl-3 pr-10 text-sm bg-white border border-gray-300 rounded-md appearance-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                >
                  <option value="">Seleccione un ciclo</option>
                  {ciclos.map((ciclo) => (
                    <option key={ciclo} value={ciclo}>{ciclo}</option>
                  ))}
                </select>
                <ChevronDown className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="actividad" className="text-sm font-medium text-gray-700">Actividad</label>
              <div className="relative">
                <select
                  id="actividad"
                  name="actividad_id"
                  value={formData.actividad_id}
                  onChange={handleActividadChange}
                  required
                  disabled={!selectedCiclo}
                  className="w-full h-10 pl-3 pr-10 text-sm bg-white border border-gray-300 rounded-md appearance-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed"
                >
                  <option value="">Seleccione una actividad</option>
                  {actividades.map((actividad) => (
                    <option key={actividad.id} value={actividad.id}>{actividad.nombre}</option>
                  ))}
                </select>
                <ChevronDown className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={handleCancel}>Cancelar</Button>
            <Button type="submit" variant="default">Guardar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}