import React, { useState, useEffect } from 'react';
import { marked } from 'marked';
import { Skeleton } from './ui/skeleton';
import WordDownloader from './word-downloader';

export default function Chat() {
    const [response, setResponse] = useState<string | null>(null);

    const fetchData = async () => {
        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                }
            });

            const result = await res.json();
            setResponse(result.text);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className=''>
            {response ? (
                <div>

                    <div className='document'>
                        <div dangerouslySetInnerHTML={{ __html: marked(response) }} />
                    </div>
                    <div className='my-8 flex justify-end'>
                        <WordDownloader text={response} />
                    </div>
                </div>

            ) : (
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
                    <Skeleton className='h-4 w-3/4' />
                    <Skeleton className='h-4 w-2/4' />
                </div>


            )}
        </div>
    );
}