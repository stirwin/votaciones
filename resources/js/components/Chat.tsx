// resources/js/Components/Chat.jsx

import React, { useState, useEffect } from 'react';
import { marked } from 'marked';
import { Skeleton } from './ui/skeleton';
import axios from 'axios';
import WordDownloader from './word-downloader';

export default function Chat() {
    const [response, setResponse] = useState(null);

    const fetchData = async () => {
        try {
            const res = await axios.post('/api/chat');
            setResponse(res.data.text);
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
                    {/* Puedes agregar aquí componentes Skeleton o un spinner de carga */}
                    <p>Cargando informe...</p>
                </div>
            )}
        </div>
    );
}
