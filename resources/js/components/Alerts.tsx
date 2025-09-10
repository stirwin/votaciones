import { useEffect } from 'react';
import { usePage } from '@inertiajs/react';
import { PageProps as InertiaPageProps } from '@inertiajs/core';

interface FlashMessage {
    message: string | null;
    type?: 'success' | 'error' | 'warning' | 'info';
}

interface PageProps extends InertiaPageProps {
    flash?: FlashMessage;
}

export default function Alert() {
    const { flash } = usePage<PageProps>().props;

    useEffect(() => {
        if (flash?.message) {
            const timer = setTimeout(() => {
                // @ts-ignore - We're intentionally mutating the flash object here
                flash.message = null;
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [flash]);

    if (!flash?.message) return null;

    return (
        <div className={`fixed top-4 right-4 p-4 rounded-md text-white 
            ${flash.type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}>
            {flash.message}
        </div>
    );
}