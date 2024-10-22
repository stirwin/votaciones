import React, { useEffect, useState } from 'react'
import { Button } from '../ui/button'
import dayjs from 'dayjs'
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getMonth } from '@/lib/calendar_utils';
import DaySmall from './DaySmall';
import { useCalendar } from '@/context/CalendarContext';

export default function SmallCalendar() {

    const [currentMonthIndex, setCurrentMonthIndex] = useState(dayjs().month());
    const [currentMonth, setCurrentMonth] = useState(getMonth());
    const { monthIndex } = useCalendar();

    useEffect(() => {
        setCurrentMonth(getMonth(currentMonthIndex));
    }, [currentMonthIndex]);

    useEffect(() => {
        setCurrentMonthIndex(monthIndex);
    }, [monthIndex]);

    return (
        <>
            <div className="w-full mt-4">
                <p className="text-sm font-medium pb-4 capitalize">
                    {dayjs(new Date(dayjs().year(), currentMonthIndex)).format('MMMM YYYY')}
                </p>
                <header className="flex justify-between">

                    <Button variant={'outline'} size="icon"
                        onClick={() => setCurrentMonthIndex(currentMonthIndex - 1)}>
                        <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <Button variant={'outline'} size="icon"
                        onClick={() => setCurrentMonthIndex(currentMonthIndex + 1)} >
                        <ChevronRight className="w-4 h-4" />
                    </Button>

                </header>
                <div className="grid grid-cols-7 grid-rows-6 gap-y-2 gap-x-5 mt-4">
                    {currentMonth.map((week, index) => (
                        <React.Fragment key={index}>
                            {week.map((day, i) => (
                                <DaySmall key={i} day={day} currentMonthIndex={currentMonthIndex} index={index} />
                            ))}
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </>
    )
}

