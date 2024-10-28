// resources/js/components/Alerts.jsx

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { BellPlus, CalendarClock } from 'lucide-react';
import axios from 'axios';
import moment from 'moment';

export default function Alerts() {
  const [cycleInfo, setCycleInfo] = useState(null);

  useEffect(() => {
    const fetchCycleInfo = async () => {
      try {
        const response = await axios.get('/api/cycle-info');
        setCycleInfo(response.data);
      } catch (error) {
        console.error('Error fetching cycle info:', error);
      }
    };

    fetchCycleInfo();
  }, []);

  if (!cycleInfo) {
    return null; // Puedes reemplazar esto con un indicador de carga si lo deseas
  }

  const { currentCycle, nextCycle, currentCycleActivities, nextCycleActivities } = cycleInfo;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="text-muted-foreground">
          <CalendarClock />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-80 p-4">
        {/* Ciclo Actual */}
        <div className="mb-4">
          <DropdownMenuLabel className="text-lg font-semibold">Ciclo Actual</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {currentCycle ? (
            <div className="mt-2">
              <p className="font-medium">{currentCycle.name}</p>
              <p className="text-xs text-muted-foreground">
                Desde: {moment(currentCycle.start).format('DD/MM/YYYY')} - Hasta: {moment(currentCycle.end).format('DD/MM/YYYY')}
              </p>
              {/* Barra de Progreso */}
              <div className="mt-2">
                <ProgressBar startDate={currentCycle.start} endDate={currentCycle.end} />
              </div>
              <p className="mt-2 font-medium">Tus Actividades:</p>
              {currentCycleActivities.length > 0 ? (
                <ul className="list-disc list-inside text-sm">
                  {currentCycleActivities.map((actividad) => (
                    <li key={actividad.id}>{actividad.nombre}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-muted-foreground">No tienes actividades en este ciclo.</p>
              )}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground mt-2">No hay un ciclo actual.</p>
          )}
        </div>
        {/* Próximo Ciclo */}
        <div>
          <DropdownMenuLabel className="text-lg font-semibold">Próximo Ciclo</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {nextCycle ? (
            <div className="mt-2">
              <p className="font-medium">{nextCycle.name}</p>
              <p className="text-xs text-muted-foreground">
                Desde: {moment(nextCycle.start).format('DD/MM/YYYY')} - Hasta: {moment(nextCycle.end).format('DD/MM/YYYY')}
              </p>
              <p className="mt-2 font-medium">Tus Actividades:</p>
              {nextCycleActivities.length > 0 ? (
                <ul className="list-disc list-inside text-sm">
                  {nextCycleActivities.map((actividad) => (
                    <li key={actividad.id}>{actividad.nombre}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-muted-foreground">No tienes actividades en el próximo ciclo.</p>
              )}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground mt-2">No hay un próximo ciclo.</p>
          )}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// Componente ProgressBar
function ProgressBar({ startDate, endDate }) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const totalDuration = end - start;
  const elapsed = Math.min(Math.max(new Date() - start, 0), totalDuration);
  const progress = (elapsed / totalDuration) * 100;

  return (
    <div className="w-full bg-gray-200 rounded-full h-2.5">
      <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
    </div>
  );
}
