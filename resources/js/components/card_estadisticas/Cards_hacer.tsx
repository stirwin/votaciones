import React from 'react';
import { GetHacerStats } from '@/app/actions/ciclo/route';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { AudioLines } from 'lucide-react';

// Barra de progreso vertical
function ProgressBar({ progress, color }: { progress: number; color: string }) {
    return (
        <div className="w-6 h-24 bg-gray-100 rounded-lg flex justify-end items-end relative">
            <div className="w-full rounded-lg" style={{ height: `${progress}%`, backgroundColor: color }}></div>
            <div className="absolute z-10 w-full text-center">
               
            </div>
        </div>
    );
}

async function Cards_hacer() {
    const stats = await GetHacerStats();

    return <HacerStatsCard loading={false} data={stats} />;
}

interface HacerStatsCardProps {
    data?: Awaited<ReturnType<typeof GetHacerStats>>;
    loading: boolean;
}

function HacerStatsCard({ data, loading }: HacerStatsCardProps) {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <StatsCard
                title="Total actividades"
                value={data?.totalActivities?.toLocaleString() || ""}
                loading={loading}
                className=""
                progress={100}  // Siempre 100% para "Total actividades"
                color="#CFF7D3"
            />

            <StatsCard
                title="Semestres completados"
                value={data?.completedSemesters?.toLocaleString() || ""}
                loading={loading}
                className=""
                progress={data?.totalSemesters && data.totalSemesters > 0 ? (data?.completedSemesters || 0) / data.totalSemesters * 100 : 0} // Verificación de totalSemesters
                color="#C9DCF2"
            />

            <StatsCard
                title="Porcentaje de completitud"
                value={data?.completionRate?.toFixed(2) + "%" || ""}
                loading={loading}
                className=""
                progress={data?.completionRate || 0}  // El porcentaje ya está calculado
                color="#FCB3AD"
            />
        </div>
    );
}



export function StatsCard({
    title,
    value,
    loading,
    className,
    progress,
    color,
}: {
    title: string;
    value: string;
    className: string;
    loading: boolean;
    progress: number;
    color: string;
}) {
    return (
        <Card className={className}>
            <CardContent className="flex justify-between items-center px-6 py-3">
                <div className="w-5/6">
                    <div 
                        className="flex justify-center items-center h-10 w-10 text-white p-3 rounded"
                        style={{ backgroundColor: color }}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                            <path d="M11.25 4.533A9.707 9.707 0 0 0 6 3a9.735 9.735 0 0 0-3.25.555.75.75 0 0 0-.5.707v14.25a.75.75 0 0 0 1 .707A8.237 8.237 0 0 1 6 18.75c1.995 0 3.823.707 5.25 1.886V4.533ZM12.75 20.636A8.214 8.214 0 0 1 18 18.75c.966 0 1.89.166 2.75.47a.75.75 0 0 0 1-.708V4.262a.75.75 0 0 0-.5-.707A9.735 9.735 0 0 0 18 3a9.707 9.707 0 0 0-5.25 1.533v16.103Z" />
                        </svg>
                    </div>

                    <h1 className="text-muted-foreground">{title}</h1>
                    <p className="text-lg font-semibold">{value}</p>
                    <AudioLines className="h-4 w-4 text-red-300" />
                </div>
                <div>
                    <ProgressBar progress={progress} color={color} />
                </div>
            </CardContent>
        </Card>
    );
}

export default Cards_hacer;
