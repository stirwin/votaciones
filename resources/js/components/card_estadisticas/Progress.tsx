import React, { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { ArrowBigRightDash, AudioLines, Play, ZoomIn } from 'lucide-react';

export default function Progress() {
    const [progressData, setProgressData] = useState({
        PLANEAR: { completionRate: 45 },
        HACER: { completionRate: 65 },
        VERIFICAR: { completionRate: 80 },
        ACTUAR: { completionRate: 55 }
    });

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardContent className='flex px-6 py-3'>
                    <div className='w-5/6'>
                        <div className='flex justify-center items-center h-10 w-10 text-white p-3 rounded bg-[#FCB3AD]'>
                            <ArrowBigRightDash className="h-6 w-6" />
                        </div>
                        <h1 className="text-muted-foreground">Planear</h1>
                        <p className="text-lg font-semibold">{progressData.PLANEAR.completionRate.toFixed(2) + "%"}</p>
                        <AudioLines className='h-4 w-4 text-red-300' />
                    </div>
                    <div>
                        <ProgressBar progress={progressData.PLANEAR.completionRate} color="#FCB3AD" />
                    </div>
                </CardContent>
            </Card>
            {/*Hacer*/}
            <Card>
                <CardContent className='flex px-6 py-3'>
                    <div className='w-5/6'>
                        <div className='flex justify-center items-center h-10 w-10 text-white p-3 rounded bg-[#C6C7F8]'>
                            <ZoomIn className="h-6 w-6" />
                        </div>
                        <h1 className="text-muted-foreground">Hacer</h1>
                        <p className="text-lg font-semibold">{progressData.HACER.completionRate.toFixed(2) + "%"}</p>
                        <AudioLines className='h-4 w-4 text-red-300' />
                    </div>
                    <div>
                        <ProgressBar progress={progressData.HACER.completionRate} color="#C6C7F8" />
                    </div>
                </CardContent>
            </Card>
            {/*Verificar*/}
            <Card>
                <CardContent className='flex px-6 py-3'>
                    <div className='w-5/6'>
                        <div className='flex justify-center items-center h-10 w-10 text-white p-3 rounded bg-[#C9DCF2]'>
                            <Play className="h-6 w-6" />
                        </div>
                        <h1 className="text-muted-foreground">Verificar</h1>
                        <p className="text-lg font-semibold">{progressData.VERIFICAR.completionRate.toFixed(2) + "%"}</p>
                        <AudioLines className='h-4 w-4 text-red-300' />
                    </div>
                    <div>
                        <ProgressBar progress={progressData.VERIFICAR.completionRate} color="#C9DCF2" />
                    </div>
                </CardContent>
            </Card>
            {/*Actuar*/}
            <Card>
                <CardContent className='flex px-6 py-3'>
                    <div className='w-5/6'>
                        <div className='flex justify-center items-center h-10 w-10 text-white p-3 rounded bg-[#CFF7D3]'>
                            <ArrowBigRightDash className="h-6 w-6" />
                        </div>
                        <h1 className="text-muted-foreground">Actuar</h1>
                        <p className="text-lg font-semibold">{progressData.ACTUAR.completionRate.toFixed(2) + "%"}</p>
                        <AudioLines className='h-4 w-4 text-red-300' />
                    </div>
                    <div>
                        <ProgressBar progress={progressData.ACTUAR.completionRate} color="#CFF7D3" />
                    </div>
                </CardContent>
            </Card>
        </div>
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