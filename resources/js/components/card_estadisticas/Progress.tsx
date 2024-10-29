import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Card, CardContent } from '../ui/card';
import { ArrowBigRightDash, AudioLines, Play, ZoomIn } from 'lucide-react';

interface ProgressData {
    PLANEAR: number;
    HACER: number;
    VERIFICAR: number;
    ACTUAR: number;
}

export default function Progress() {
    const [progreso, setProgreso] = useState<ProgressData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProgress = async () => {
            try {
                const response = await axios.get('/api/progreso');
                setProgreso(response.data.progreso);
            } catch (error) {
                console.error('Error al obtener el progreso:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProgress();
    }, []);

    if (loading) {
        return <p>Cargando progreso...</p>;
    }

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {/* Planear */}
            <ProgressCard title="Planear" progress={progreso?.PLANEAR || 0} color="#FCB3AD" icon={ArrowBigRightDash} />
            {/* Hacer */}
            <ProgressCard title="Hacer" progress={progreso?.HACER || 0} color="#C6C7F8" icon={ZoomIn} />
            {/* Verificar */}
            <ProgressCard title="Verificar" progress={progreso?.VERIFICAR || 0} color="#C9DCF2" icon={Play} />
            {/* Actuar */}
            <ProgressCard title="Actuar" progress={progreso?.ACTUAR || 0} color="#CFF7D3" icon={ArrowBigRightDash} />
        </div>
    );
}

interface ProgressCardProps {
    title: string;
    progress: number;
    color: string;
    icon: React.ComponentType<{ className?: string }>;
}

function ProgressCard({ title, progress, color, icon: Icon }: ProgressCardProps) {
    return (
        <Card>
            <CardContent className="flex px-6 py-3">
                <div className="w-5/6">
                    <div className={`flex justify-center items-center h-10 w-10 text-white p-3 rounded`} style={{ backgroundColor: color }}>
                        <Icon className="h-6 w-6" />
                    </div>
                    <h1 className="text-muted-foreground">{title}</h1>
                    <p className="text-lg font-semibold">{progress.toFixed(2) + "%"}</p>
                    <AudioLines className="h-4 w-4 text-red-300" />
                </div>
                <div>
                    <ProgressBar progress={progress} color={color} />
                </div>
            </CardContent>
        </Card>
    );
}

interface ProgressBarProps {
    progress: number;
    color: string;
}

function ProgressBar({ progress, color }: ProgressBarProps) {
    return (
        <div className="w-6 h-full bg-gray-100 rounded-lg flex justify-center items-end relative">
            <div className="h-full w-6 rounded" style={{ height: `${progress}%`, backgroundColor: color }}></div>
        </div>
    );
}
