// resources/js/Pages/CicloPHVA/Hacer.jsx

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Head, Link, usePage } from '@inertiajs/react';
import { Eye } from 'lucide-react';
import HacerLayout from '@/Layouts/HacerLayout';
import { Badge } from '@/components/ui/badge';
import axios from 'axios';
import ProgramaSelector, { Programa } from '@/components/dashboard/ProgramaSelector';
import { Inertia } from '@inertiajs/inertia';

interface Actividad {
  id: number;
  nombre: string;
  descripcion: string;
  semestresCompletados: number;
  totalSemestres: number;
  completionRate: number;
}

interface HacerProps {
  actividadesHacer: any[];
  programaActivo: string;
}

// Se extiende la definición de PageProps para incluir `auth`
interface PageProps extends Record<string, any> {
  programas: Programa[];
  auth: {
    user: any;
  };
}

export default function Hacer({ actividadesHacer, programaActivo }: HacerProps) {
  const { programas } = usePage<PageProps>().props;
  const [selectedPrograma, setSelectedPrograma] = useState<string | number>(programaActivo);
  const [actividadesConProgreso, setActividadesConProgreso] = useState<Actividad[]>([]);

  useEffect(() => {
    console.log("Programa Activo en Hacer.tsx:", selectedPrograma);
    const fetchProgress = async () => {
      try {
        const response = await axios.get('/api/hacer/progreso-actividades', {
          params: { programa_id: selectedPrograma }
        });
        console.log("Progreso recibido:", response.data);
        setActividadesConProgreso(response.data);
      } catch (error) {
        console.error('Error al obtener el progreso de actividades:', error);
      }
    };

    fetchProgress();
  }, [selectedPrograma]);

  const handleProgramaChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newPrograma = e.target.value;
    setSelectedPrograma(newPrograma);
    try {
      const response = await axios.post('/cambiar-programa', { programa_id: newPrograma });
      if (response.data && response.data.success) {
        // Recargamos la página completa, similar a lo que se hace en Dashboard.tsx,
        // para que se refresquen todos los datos y se actualice la sesión.
        window.location.reload();
      } else {
        console.error('Error al actualizar el programa.');
      }
    } catch (error) {
      console.error('Error al actualizar el programa:', error);
    }
  };

  return (
    <HacerLayout>
      <Head title="Hacer" />
      <div className="px-14 mb-8">
        <h1 className="text-3xl font-extrabold text-[#4a4a4a] mb-2">Actividades del Ciclo "Hacer"</h1>
        <p className="text-base text-[#6b7280]">
          Aquí puedes ver las actividades asignadas en el ciclo "Hacer" y su progreso.
        </p>
        <ProgramaSelector
          programas={programas}
          selectedPrograma={selectedPrograma}
          onChange={handleProgramaChange}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-14 mb-3">
        {actividadesConProgreso && actividadesConProgreso.length > 0 ? (
          actividadesConProgreso.map((activity) => (
            <Card key={activity.id} className="hover:shadow-lg transition-shadow duration-200 border border-gray-200 rounded-lg">
              <CardHeader className="py-4 bg-[#f9fafb]">
                <CardTitle className="text-xl font-semibold text-[#374151] truncate">{activity.nombre}</CardTitle>
                <CardDescription className="mt-2 text-sm text-[#6b7280] line-clamp-2">
                  {activity.descripcion}
                </CardDescription>
              </CardHeader>
              <CardContent className="px-6 py-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#4a4a4a]">Progreso</span>
                  <span className="text-sm text-[#6b7280]">
                    {activity.semestresCompletados} de {activity.totalSemestres} semestres
                  </span>
                </div>
                <Progress value={activity.completionRate} className="h-2" />
              </CardContent>
              <CardFooter className="flex justify-between items-center px-6 py-4">
                <Badge variant={activity.completionRate === 100 ? 'default' : 'secondary'}>
                  {activity.completionRate === 100 ? 'Completada' : 'En progreso'}
                </Badge>
                <Button asChild variant="outline" className="gap-2 text-sm text-[#4a4a4a] hover:bg-gray-100">
                  <Link href={route('ciclophva.hacer.id', activity.id)}>
                    Ver más <Eye className="w-4 h-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))
        ) : (
          <p className="text-[#6b7280]">No hay actividades disponibles.</p>
        )}
      </div>
    </HacerLayout>
  );
}
