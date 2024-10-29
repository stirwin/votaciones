// resources/js/Pages/CicloPHVA/Hacer.jsx

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Head, Link } from '@inertiajs/react';
import { Eye } from 'lucide-react';
import HacerLayout from '@/Layouts/HacerLayout';
import { Badge } from '@/components/ui/badge';
import axios from 'axios';

interface HacerProps {
  actividadesHacer: Actividad[];
}

export default function Hacer({ actividadesHacer }: HacerProps) {
  const [actividadesConProgreso, setActividadesConProgreso] = useState([]);

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const response = await axios.get('/api/hacer/progreso-actividades');
        setActividadesConProgreso(response.data);
      } catch (error) {
        console.error('Error fetching progress data:', error);
      }
    };

    fetchProgress();
  }, []);

  return (
    <>
      <HacerLayout>
        <Head title="Hacer" />

        <div className="px-14 mb-8">
          <h1 className="text-3xl font-extrabold text-[#4a4a4a] mb-2">Actividades del Ciclo "Hacer"</h1>
          <p className="text-base text-[#6b7280]">
            Aquí puedes ver las actividades asignadas en el ciclo "Hacer" y su progreso.
          </p>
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
                  <Badge variant={activity.completionRate === 100 ? 'success' : 'secondary'}>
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
    </>
  );
}
