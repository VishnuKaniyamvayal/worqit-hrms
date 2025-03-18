"use client"

import { AddEventDialog } from '@/app/(dashboard)/holidays/AddEventDialog';
import {
    Calendar,
    CalendarCurrentDate,
    CalendarDayView,
    CalendarEvent,
    CalendarMonthView,
    CalendarNextTrigger,
    CalendarPrevTrigger,
    CalendarTodayTrigger,
    CalendarViewTrigger,
    CalendarWeekView,
    CalendarYearView,
} from '@/components/ui/full-calendar';
import { Branch, UserType } from '@prisma/client';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function HCalendar({ branches, user, events }: { branches: Branch[], user: { role: UserType, branch_id: string }, events: CalendarEvent[] }) {
    const [alertOpen, setAlertOpen] = useState(false)
    const [selectedDate, setSelectedDate] = useState(new Date())
    const handleDateClick = (date: Date) => {
        setSelectedDate(date)
        setAlertOpen(true)
    }

    return (
        <>
            <AddEventDialog branches={branches} user={user} isOpen={alertOpen} onOpenChange={setAlertOpen} selectedDate={selectedDate} />
            <Calendar
                events={events}
            >
                <div className="h-dvh p-14 flex flex-col">
                    <div className="flex px-6 items-center gap-2 mb-6">
                        <CalendarViewTrigger
                            className="aria-[current=true]:bg-accent"
                            view="day"
                        >
                            Day
                        </CalendarViewTrigger>
                        <CalendarViewTrigger
                            view="week"
                            className="aria-[current=true]:bg-accent"
                        >
                            Week
                        </CalendarViewTrigger>
                        <CalendarViewTrigger
                            view="month"
                            className="aria-[current=true]:bg-accent"
                        >
                            Month
                        </CalendarViewTrigger>
                        <CalendarViewTrigger
                            view="year"
                            className="aria-[current=true]:bg-accent"
                        >
                            Year
                        </CalendarViewTrigger>

                        <span className="flex-1" />

                        <CalendarCurrentDate />

                        <CalendarPrevTrigger>
                            <ChevronLeft size={20} />
                            <span className="sr-only">Previous</span>
                        </CalendarPrevTrigger>

                        <CalendarTodayTrigger>Today</CalendarTodayTrigger>

                        <CalendarNextTrigger>
                            <ChevronRight size={20} />
                            <span className="sr-only">Next</span>
                        </CalendarNextTrigger>
                    </div>
                    <div className="flex-1 px-6 overflow-hidden">
                        <CalendarDayView />
                        <CalendarWeekView />
                        <CalendarMonthView handleClick={handleDateClick} />
                        <CalendarYearView />
                    </div>
                </div>
            </Calendar>
        </>

    );
}