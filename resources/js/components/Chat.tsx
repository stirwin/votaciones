import React, { useState, useEffect } from 'react';
import { marked } from 'marked';
import { Skeleton } from './ui/skeleton';
import axios from 'axios';
import WordDownloader from './word-downloader';
import toast from 'react-hot-toast';

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from './ui/button';
import { FileDown } from 'lucide-react';

export default function Chat() {
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            const res = await axios.post('/api/chat');
            setSummary(res.data.summary);
            console.log('Respuesta de la API:', res.data);
            toast.success('Resumen creado y guardado con éxito.'); // Mensaje de éxito
        } catch (error) {
            console.error('Error fetching data:', error);
            toast.error('Error al generar el resumen.'); // Mensaje de error
        } finally {
            setLoading(false);
        }
    };



    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className='w-full'>
            <CardHeader>
                <CardTitle>Resumen Generado</CardTitle>
            </CardHeader>
            <CardContent>

                {loading ? (
                    <div className="space-y-6 bg-blue-50 p-4 rounded-md">
                    <div className="space-y-2">
                      <Skeleton className="h-10 w-3/4 bg-blue-200" /> {/* Title */}
                      <Skeleton className="h-4 w-1/2 bg-blue-100" /> {/* Subtitle or date */}
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-full bg-blue-100" />
                      <Skeleton className="h-4 w-full bg-blue-100" />
                      <Skeleton className="h-4 w-3/4 bg-blue-100" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-6 w-1/4 bg-blue-200" /> {/* Section title */}
                      <Skeleton className="h-4 w-full bg-blue-100" />
                      <Skeleton className="h-4 w-full bg-blue-100" />
                      <Skeleton className="h-4 w-2/3 bg-blue-100" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-6 w-1/4 bg-blue-200" /> {/* Another section title */}
                      <Skeleton className="h-4 w-full bg-blue-100" />
                      <Skeleton className="h-4 w-5/6 bg-blue-100" />
                      <Skeleton className="h-4 w-full bg-blue-100" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-1/2 bg-blue-100" />
                      <Skeleton className="h-4 w-3/4 bg-blue-100" />
                    </div>
                  </div>
                ) : summary ? (
                    <div className="prose prose-sm max-w-none">
                        <div dangerouslySetInnerHTML={{ __html: marked(summary) }} />
                    </div>
                ) : (
                    <p>No se ha generado ningún resumen.</p>
                )}

            </CardContent>
            <CardFooter className="flex justify-between">
                {summary && (
                    <div>
                        <WordDownloader text={summary} />

                    </div>
                )}
            </CardFooter>
        </div>
    );
}
