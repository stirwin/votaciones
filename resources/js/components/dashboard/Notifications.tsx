import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Bell } from 'lucide-react';

interface Notificacion {
    id: number;
    actividadNombre: string;
    fechaInicio: string | null;
}

export function Notifications({ className }: { className?: string }) {
    const [recentActivities, setRecentActivities] = useState<Notificacion[]>([]);

    useEffect(() => {
        const fetchRecentActivities = async () => {
            try {
                const response = await axios.get('/api/cronogramas/recent');
                setRecentActivities(response.data);
            } catch (error) {
                console.error('Error fetching recent activities:', error);
            }
        };

        fetchRecentActivities();
    }, []);

    return (
        <div className={cn('p-4 border-r bg-white rounded-lg ', className)}>
            <div className="flex items-center pb-4 border-b border-gray-200">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <h1 className="text-lg font-semibold text-gray-700 ml-2">Últimas actividades agregadas</h1>
            </div>
            <div className="flex flex-col gap-4 mt-4">
                {recentActivities.length > 0 ? (
                    recentActivities.map((notify) => (
                        <div
                            key={notify.id}
                            className="flex items-center p-3 border rounded-lg shadow-sm bg-gray-50 hover:bg-gray-100 transition"
                        >
                            <img
                                src="/img/notificaciones/IconSignal.svg"
                                alt="icon"
                                className="w-8 h-8 text-blue-600"
                            />
                            <div className="ml-3">
                                <p className="text-sm font-medium text-gray-800">{notify.actividadNombre}</p>
                                <p className="text-xs text-gray-500">
                                    {notify.fechaInicio
                                        ? new Date(notify.fechaInicio).toLocaleDateString()
                                        : 'Sin fecha'}
                                </p>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-sm text-gray-500">No hay actividades recientes.</p>
                )}
            </div>
        </div>
    );
}
