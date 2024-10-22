import { cn } from '@/lib/utils'
import { Link } from '@inertiajs/react'
import { Fullscreen } from 'lucide-react'
import React from 'react'
import SmallCalendar from './SmallCalendar'

export default function Cronograma({ className }: { className?: string }) {
    return (
        <>
            <div className={cn('rounded-2xl p-6', className)}>
                <div className='flex justify-end'>
                    <Link href={route('cronogramas.index')}>
                        <Fullscreen
                            className='w-5 h-5 cursor-pointer' />
                    </Link>
                </div>
                <div className='flex justify-center items-center'>
                    <SmallCalendar />
                </div>
            </div>
        </>
    )
}

