import React from 'react'
import { Dayjs } from 'dayjs';
import { useCalendar } from '@/context/CalendarContext';
import Day from './Day';

interface MonthProps {
    Month: Dayjs[][];
    events: EventCalendar[];
  }

  export default function Month({ Month, events }: MonthProps) {
    return (
      <div className='mt-5 grid grid-cols-7 grid-rows-5 px-8'>
        {Month.map((week, index) => (
          <React.Fragment key={index}>
            {week.map((day, i) => (
              <Day day={day} rowIndex={index} key={i} events={events} />
            ))}
          </React.Fragment>
        ))}
      </div>
    );
  }
