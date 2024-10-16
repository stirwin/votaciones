
import { cn } from '@/lib/utils';
// import { Image } from '@nextui-org/react';
import { useEffect, useState } from 'react';

interface notificaciones {
    id: number;
    actividadNombre: string;
    fechaInicio: Date | null;
}

export function Notifications({ className }: { className?: string }) {

    const [recentActivities, setRecentActivities] = useState<notificaciones[] | null>(null); // Inicializa el estado con un arreglo vacío

    // useEffect(() => {
    //     const loadRecentActivities = async () => {
    //         try {
    //             const activities = await getRecentCronogramas(); // Obtén las actividades recientes
    //             setRecentActivities(activities); // Actualiza el estado con las actividades recientes
    //         } catch (error) {
    //             console.error(error);
    //         }
    //     }

    //     loadRecentActivities(); // Llama a la función para cargar las actividades recientes
    // }, [])

    return (
        <div className={cn('p-4 border-r', className)}>
            <h1 className='pb-2'>Ultimas actividades agregadas</h1>
            <div className='flex flex-col gap-4 px-3'>
                {recentActivities?.map((notify, index) => (
                    <div key={notify.id} className='flex items-start py-2 px-1'>
                        <img src="/img/notificaciones/IconSignal.svg" alt="icon" className='w-6 h-6' />
                        <div className='ml-2'>
                            <p className='text-sm'>{notify.actividadNombre}</p>
                            <p className='text-xs text-gray-300'>
                                {notify.fechaInicio
                                    ? new Date(notify.fechaInicio).toLocaleDateString()
                                    : "Sin fecha"}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}


