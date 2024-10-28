import React, { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import dayjs from 'dayjs'
import { Button } from '../ui/button'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCalendar } from '@/context/CalendarContext'
import { getMonth } from '@/lib/calendar_utils'
import Month from './Month'
import EventsModal from './EventsModal'
import ShowEvents from './ShowEvents'
import ExcelDownloader from './excel-downloader'

export default function BigCalendar() {

    const { showEventModal, showDetailsModal } = useCalendar();

    const { monthIndex, setMonthIndex, savedEvents } = useCalendar();
    const [currentMonth, setCurrentMonth] = useState(getMonth());

    useEffect(() => {
        setCurrentMonth(getMonth(monthIndex));
    }, [monthIndex]);

    function handlePrevMonth() {
        setMonthIndex(monthIndex - 1)
    }

    function handleNextMonth() {
        setMonthIndex(monthIndex + 1)
    }

    function handleReset() {
        setMonthIndex(monthIndex === dayjs().month() ? monthIndex + Math.random() : dayjs().month())
    }
    
    return (
        <>
            <Card className=" col-span-1 md:col-span-2 lg:col-span-5">
                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-8'>
                    <CardTitle className='text-2xl font-bold capitalize'>
                        {dayjs(new Date(dayjs().year(), monthIndex)).format('MMMM YYYY')}
                    </CardTitle>
                    <div className="space-x-2">
                        <Button variant="outline" size="icon" onClick={() => handlePrevMonth()}>
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="icon" onClick={() => handleNextMonth()}>
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                    </div>
                </CardHeader>

                <CardContent>
                   <div className='flex justify-end mt-6 ml-5'>
                        <ExcelDownloader />
                    </div> 
                      <Month Month={currentMonth} events={savedEvents} />



                </CardContent>
            </Card>
            {showEventModal && <EventsModal />}
            {showDetailsModal && <ShowEvents />}
        </>
    )
}
