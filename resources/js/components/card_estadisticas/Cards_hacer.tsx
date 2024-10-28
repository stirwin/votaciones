// resources/js/components/card_estadisticas/Cards_hacer.tsx

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { AudioLines } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface HacerStats {
    totalActivities: number;
    completedSemesters: number;
    completionRate: number;
}

function ProgressBar({ progress, color }: { progress: number; color: string }) {
    return (
        <div className="w-6 h-24 bg-gray-100 rounded-lg flex justify-end items-end relative">
            <div className="w-full rounded-lg" style={{ height: `${progress}%`, backgroundColor: color }}></div>
            <div className="absolute z-10 w-full text-center"></div>
        </div>
    );
}

export default function Cards_hacer() {
    const [stats, setStats] = useState<HacerStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await axios.get('/api/hacer/stats');
                setStats(response.data);
            } catch (error) {
                console.error('Error fetching Hacer stats:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    return <HacerStatsCard loading={loading} data={stats} />;
}

interface HacerStatsCardProps {
    data?: HacerStats;
    loading: boolean;
}

function HacerStatsCard({ data, loading }: HacerStatsCardProps) {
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
                loading={loading}
                className=""
                progress={100}  // Siempre 100% para "Total actividades"
                color="#CFF7D3"
            />

            <StatsCard
                title="Semestres completados"
                value={data?.completedSemesters?.toLocaleString() || "0"}
                loading={loading}
                className=""
                progress={data?.totalActivities && data.totalActivities > 0 ? (data.completedSemesters / (data.totalActivities * 10)) * 100 : 0} // Verificación de totalSemesters
                color="#C9DCF2"
            />

            <StatsCard
                title="Porcentaje de completitud"
                value={data?.completionRate?.toFixed(2) + "%" || "0%"}
                loading={loading}
                className=""
                progress={data?.completionRate || 0}  // El porcentaje ya está calculado
                color="#FCB3AD"
            />
        </div>
    );
}

interface StatsCardProps {
    title: string;
    value: string;
    loading: boolean;
    className: string;
    progress: number;
    color: string;
}

function StatsCard({
    title,
    value,
    loading,
    className,
    progress,
    color,
}: StatsCardProps) {
    return (
        <Card className={className}>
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
