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

interface Cycle {
  name: string;
  start: string;
  end: string;
}

interface Activity {
  id: number;
  nombre: string;
}

interface CycleInfo {
  currentCycle: Cycle | null;
  nextCycle: Cycle | null;
  academicPeriod: string;
  currentCycleActivities: Activity[];
  nextCycleActivities: Activity[];
  currentTime: string;
}

const ProgressBar: React.FC<{ startDate: string; endDate: string }> = ({ startDate, endDate }) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const totalDuration = end.getTime() - start.getTime();
  const elapsed = Math.min(Math.max(Date.now() - start.getTime(), 0), totalDuration);
  const progress = (elapsed / totalDuration) * 100;

  return (
    <div className="w-full bg-gray-200 rounded-full h-2.5">
      <div 
        className="bg-blue-600 h-2.5 rounded-full transition-all duration-300" 
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

const Alerts: React.FC = () => {
  const [cycleInfo, setCycleInfo] = useState<CycleInfo | null>(null);

  useEffect(() => {
    const fetchCycleInfo = async () => {
      try {
        const { data } = await axios.get<CycleInfo>('/api/cycle-info');
        setCycleInfo(data);
      } catch (error) {
        console.error('Error fetching cycle info:', error);
      }
    };

    fetchCycleInfo();
  }, []);

  if (!cycleInfo) return null;

  const { currentCycle, nextCycle, currentCycleActivities, nextCycleActivities } = cycleInfo;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="text-muted-foreground">
          <CalendarClock className="h-5 w-5" />
        </Button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent className="w-80 p-4" align="end">
        <div className="space-y-4">
          {/* Ciclo Actual */}
          <div>
            <DropdownMenuLabel className="text-lg font-semibold">
              Ciclo Actual - {cycleInfo.academicPeriod}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            
            {currentCycle ? (
              <div className="mt-2 space-y-2">
                <div>
                  <p className="font-medium">{currentCycle.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {moment(currentCycle.start).format('DD/MM/YYYY')} - {moment(currentCycle.end).format('DD/MM/YYYY')}
                  </p>
                </div>
                
                <ProgressBar startDate={currentCycle.start} endDate={currentCycle.end} />
                
                {currentCycleActivities.length > 0 ? (
                  <>
                    <p className="font-medium text-sm">Tus Actividades:</p>
                    <ul className="list-disc list-inside pl-2 text-sm">
                      {currentCycleActivities.map((actividad) => (
                        <li key={actividad.id} className="truncate">
                          {actividad.nombre}
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p className="text-xs text-muted-foreground">No hay actividades asignadas</p>
                )}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Período entre ciclos</p>
            )}
          </div>

          {/* Próximo Ciclo */}
          <div>
            <DropdownMenuLabel className="text-lg font-semibold">
              Próximo Ciclo
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            
            {nextCycle ? (
              <div className="mt-2 space-y-2">
                <div>
                  <p className="font-medium">{nextCycle.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {moment(nextCycle.start).format('DD/MM/YYYY')} - {moment(nextCycle.end).format('DD/MM/YYYY')}
                  </p>
                </div>
                
                {nextCycleActivities.length > 0 ? (
                  <>
                    <p className="font-medium text-sm">Tus Actividades:</p>
                    <ul className="list-disc list-inside pl-2 text-sm">
                      {nextCycleActivities.map((actividad) => (
                        <li key={actividad.id} className="truncate">
                          {actividad.nombre}
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p className="text-xs text-muted-foreground">No hay actividades programadas</p>
                )}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No hay próximo ciclo definido</p>
            )}
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default Alerts;