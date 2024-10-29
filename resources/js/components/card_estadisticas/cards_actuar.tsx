import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Card, CardContent } from '@/components/ui/card';

import { Skeleton } from '@/components/ui/skeleton';
import { AudioLines } from 'lucide-react';

interface ActuarStats {
    totalActivities: number;
    completionRate: number;
    completedGeneral: boolean;
}

function ProgressBar({ progress, color }: { progress: number; color: string }) {
    return (
        <div className="w-6 h-24 bg-gray-100 rounded-lg flex justify-end items-end relative">
            <div className="w-full rounded-lg" style={{ height: `${progress}%`, backgroundColor: color }}></div>
            <div className="absolute z-10 w-full text-center"></div>
        </div>
    );
}

export default function Cards_actuar() {
    const [stats, setStats] = useState<ActuarStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await axios.get('/api/actuar/stats');
                setStats(response.data);
            } catch (error) {
                console.error('Error fetching Actuar stats:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    return <ActuarStatsCard loading={loading} data={stats} />;
}

interface ActuarStatsCardProps {
    data?: ActuarStats;
    loading: boolean;
}

function ActuarStatsCard({ data, loading }: ActuarStatsCardProps) {
    if (loading) {
        return (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-32 w-full" />
            </div>
        );
    }

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <StatsCard
                title="Total actividades"
                value={data?.totalActivities?.toLocaleString() || "0"}
                progress={100}  // Siempre 100% para "Total actividades"
                color="#CFF7D3"
            />

            <StatsCard
                title="Estado de la actividad"
                value={data?.completedGeneral ? "Completada" : "Pendiente"}
                progress={data?.completedGeneral ? 100 : 0}
                color="#C9DCF2"
            />

            <StatsCard
                title="Porcentaje de completitud"
                value={data?.completionRate?.toFixed(2) + "%" || "0%"}
                progress={data?.completionRate || 0}
                color="#FCB3AD"
            />
        </div>
    );
}

interface StatsCardProps {
    title: string;
    value: string;
    progress: number;
    color: string;
}

function StatsCard({
    title,
    value,
    progress,
    color,
}: StatsCardProps) {
    return (
        <Card>
            <CardContent className="flex justify-between items-center px-6 py-3">
                <div className="w-5/6">
                    <div
                        className="flex justify-center items-center h-10 w-10 text-white p-3 rounded"
                        style={{ backgroundColor: color }}
                    >
                        <AudioLines className="h-6 w-6" />
                    </div>
                    <h1 className="text-muted-foreground">{title}</h1>
                    <p className="text-lg font-semibold">{value}</p>
                </div>
                <div>
                    <ProgressBar progress={progress} color={color} />
                </div>
            </CardContent>
        </Card>
    );
}
