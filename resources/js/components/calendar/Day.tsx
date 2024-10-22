import { useCalendar } from '@/context/CalendarContext';
import axios from 'axios';
import dayjs, { Dayjs } from 'dayjs';
import React, { useEffect, useState } from 'react'

interface EventCalendar {
    id: string;
    nombre: string;
    description: string;
    cicloPHVA: string;
    fecha_inicio: string;
    fecha_fin: string;
}

interface DayProps {
    day: Dayjs;
    rowIndex: number;
    events?: EventCalendar[];
}

export default function Day({ day, rowIndex, events }: DayProps) {

    const [dayEvents, setDayEvents] = useState<EventCalendar[]>([]);
    const { setDaySelected, setShowEventModal, setSelectedEvent, setShowDetailsModal, setSelectedActividad, monthIndex } = useCalendar();
    const [clickedOnEvent, setClickedOnEvent] = useState(false);

    // useEffect(() => {
    //     const filteredEvents = events.filter(evt => dayjs(evt.fecha_inicio).isSame(day, 'day'));
    //     setDayEvents(filteredEvents);
    // }, [events, day]);

    function getCurrentDayClass() {
        return day.format('DD-MM-YYYY') === dayjs().format('DD-MM-YYYY') ? 'bg-[#18181b] text-primary-foreground font-semibold rounded w-7' : '';
    }

    const handleCreateEvent = () => {
        setTimeout(() => {
            if (!clickedOnEvent) {
                setDaySelected(day);
                setSelectedEvent(null);
                setShowEventModal(true); // Abrir modal de creación
            }
            setClickedOnEvent(false);
        }, 50);
    };

    const handleShowEventDetails = async (evt: EventCalendar, e: React.MouseEvent) => {
        e.stopPropagation();
        setClickedOnEvent(true);

        const cronogramaId = parseInt(evt.id, 10);

        if (isNaN(cronogramaId)) {
            console.error("Invalid activity ID:", evt.id);
            return;
        }

        try {
            const response = await axios.get(`/dashboard/cronograma/${cronogramaId}`);
            const cronograma = response.data;

            setSelectedEvent(evt); // Sigue siendo un EventCalendar puro
            setSelectedActividad(cronograma); // Maneja actividad por separado
            setShowDetailsModal(true);
        } catch (error) {
            console.error('Error fetching cronograma:', error);
        }
    };

    function getBackgroundColor(ciclo: string): string {
        switch (ciclo) {
            case 'PLANEAR':
                return 'bg-[#FCB3AD]';
            case 'HACER':
                return 'bg-[#C6C7F8]';
            case 'VERIFICAR':
                return 'bg-[#C9DCF2]';
            case 'ACTUAR':
                return 'bg-[#CFF7D3]';
            default:
                return 'bg-blue-400';
        }
    }

    function getDayClass(day: any): string {
        return day.month() === monthIndex ? 'text-black' : 'text-gray-400';
    }

    return (
        <>
            <div className='min-h-[100px] px-2 cursor-pointer border-b border-r' onClick={handleCreateEvent}>
                {rowIndex === 0 && (<div className='text-center font-medium capitalize'>{day.format('ddd')}</div>)}
                <div
                    className={`text-sm pl-1.5 pr-1 py-1 my-1 ${getCurrentDayClass()} ${getDayClass(day)}`}
                >
                    {parseInt(day.format('DD'), 10)}

                    <div className='flex flex-col gap-1'>
                        {/* {dayEvents.map((evt, index) => (
                            <div
                                key={index}
                                className={`${getBackgroundColor(evt.cicloPHVA)} text-white px-2 rounded text-xs font-medium truncate p-1 mb-1 cursor-pointer`}
                                onClick={(e) => handleShowEventDetails(evt, e)}
                            >
                                {evt.nombre ? evt.nombre : 'Sin nombre'}
                            </div>
                        ))} */}
                    </div>
                </div>

            </div>
        </>
    )
}
