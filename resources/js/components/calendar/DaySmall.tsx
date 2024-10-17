import { useCalendar } from '@/context/CalendarContext';
import dayjs, { Dayjs } from 'dayjs';
import React, { useEffect, useState } from 'react';

interface EventCalendar {
    title: string;
    description: string;
    cicloPHVA: string;
    date: string;
    id: string;
}

interface DaySmallProps {
    day: Dayjs;
    currentMonthIndex: number;
    index: number;
}

export default function DaySmall({ day, currentMonthIndex, index }: DaySmallProps) {
    // const [dayEvents, setDayEvents] = useState<EventCalendar[]>([]);
    const { setSmallCalendarMonth, setDaySelected, setShowEventModal, daySelected } = useCalendar();

    // useEffect(() => {
    //     const allEvents = [...savedEvents, ...events];
    //     const filteredEvents = allEvents.filter(evt => dayjs(evt.date).isSame(day, 'day'));
    //     setDayEvents(filteredEvents);
    // }, [savedEvents, events, day]);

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
                setShowEventModal(true);
            }}
            className={`px-1 py-1 flex flex-col gap-x-1 justify-center items-center rounded-lg ${switchButtonClass(day)}`}>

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
            {/** {dayEvents.length > 0 && (
             // <div className='flex flex-wrap justify-center mt-1'>
                 //   {dayEvents.map((evt, idx) => (
                   //     <div key={idx} className='bg-[#FCB3AD] rounded-full w-1 h-1 m-0.5'></div>
                   // ))}
               // </div>
          //  )}*/}
        </button>
    );
}
