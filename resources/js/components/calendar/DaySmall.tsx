import { useCalendar } from '@/context/CalendarContext';
import dayjs, { Dayjs } from 'dayjs';
import React, { useEffect, useState } from 'react';

interface DaySmallProps {
    day: Dayjs;
    currentMonthIndex: number;
    index: number;
}

export default function DaySmall({ day, currentMonthIndex, index }: DaySmallProps) {
    const { setSmallCalendarMonth, setDaySelected, setShowEventModal, daySelected, savedEvents } = useCalendar();

    // Filtrar eventos que coinciden con el día actual
    const dayEvents = savedEvents.filter(event => dayjs(event.fecha_inicio).isSame(day, 'day'));

    function switchButtonClass(day: Dayjs) {
        const format = "DD-MM-YY";
        const today = dayjs().format(format);
        const selected = day.format(format);
        const selectedDay = daySelected && daySelected.format(format);

        if (selected === today) {
            return 'bg-black text-white';
        } else if (selected === selectedDay) {
            return 'bg-blue-400 text-white';
        } else {
            return '';
        }
    }

    function getDayClass(day: any): string {
        return day.month() === currentMonthIndex ? '' : 'text-gray-400';
    }

    return (
        <button
            onClick={() => {
                setSmallCalendarMonth(currentMonthIndex);
                setDaySelected(day);
                setShowEventModal(true); // Abrir modal de evento
            }}
            className={`px-1 py-1 flex flex-col gap-x-1 justify-center items-center rounded-lg ${switchButtonClass(day)}`}
        >
            {index === 0 && (
                <span className={`text-xs py-1 capitalize
                    ${dayjs().format("DD-MM-YY") == day.format("DD-MM-YY") || daySelected?.format("DD-MM-YY") == day.format("DD-MM-YY") ? '' : 'text-gray-400'}
                    ${getDayClass(day)}`}>
                    {day.format('dd')}
                </span>
            )}

            <span className={`text-xs
                ${dayjs().format("DD-MM-YY") == day.format("DD-MM-YY") || daySelected?.format("DD-MM-YY") == day.format("DD-MM-YY") ? '' : 'text-black'}
                ${getDayClass(day)}`}>
                {day.format('D')}
            </span>

            {/* Mostrar puntos debajo del día si hay eventos */}
            {dayEvents.length > 0 && (
                <div className="flex justify-center mt-1 space-x-1">
                    {dayEvents.slice(0, 3).map((_, idx) => (
                        <div key={idx} className="bg-[#FCB3AD] rounded-full w-1 h-1"></div>
                    ))}
                </div>
            )}
        </button>
    );
}
