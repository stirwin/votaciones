import React, { useState, useEffect } from 'react';
import { marked } from 'marked';
import { Skeleton } from './ui/skeleton';
import axios from 'axios';
import WordDownloader from './word-downloader';
import toast from 'react-hot-toast';

export default function Chat() {
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            const res = await axios.post('/api/chat');
            setSummary(res.data.summary);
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
        <div className=''>
            {loading ? (
                <div className='space-y-2'>
                    <div className="py-4 mb-5 space-y-2">
                        <Skeleton className='h-4 w-full' />
                        <Skeleton className='h-4 w-full' />
                        <Skeleton className='h-4 w-2/4' />
                        <Skeleton className='h-4 w-3/4' />
                        <Skeleton className='h-4 w-2/4' />
                    </div>
                    <Skeleton className='h-4 w-full' />
                    <Skeleton className='h-4 w-full' />
                    <Skeleton className='h-4 w-2/4' />
                </div>
            ) : (
                summary && (
                    <div>
                        <div className='document'>
                            <div dangerouslySetInnerHTML={{ __html: marked(summary) }} />
                        </div>
                        <div className='my-8 flex justify-end'>
                            <WordDownloader text={summary} />
                        </div>
                    </div>
                )
            )}
        </div>
    );
}