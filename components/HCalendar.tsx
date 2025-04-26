"use client"

import { AddEventDialog } from '@/app/(dashboard)/holidays/AddEventDialog';
import { ViewEventDialog } from '@/app/(dashboard)/holidays/ViewEventDialog';
import {
    Calendar,
    CalendarCurrentDate,
    CalendarEvent,
    CalendarMonthView,
    CalendarNextTrigger,
    CalendarPrevTrigger,
    CalendarTodayTrigger,
    CalendarViewTrigger,
} from '@/components/ui/full-calendar';
import { Branch, UserType } from '@prisma/client';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function HCalendar({ branches, user, events }: { branches: Branch[], user: { role: UserType, branch_id: string }, events: CalendarEvent[] }) {
    const [alertOpen, setAlertOpen] = useState(false)
    const [viewEventDialogState, setViewEventDialogState] = useState(false)
    const [selectedDate, setSelectedDate] = useState(new Date())
    const [selectedEvents, setSelectedEvents] = useState<CalendarEvent[]>([])
    const handleDateClick = (date: Date, calendarEvents: CalendarEvent[]) => {
        if (calendarEvents.length > 0) {
            setSelectedEvents(calendarEvents)
            setViewEventDialogState(true)
        }
        else {
            setSelectedDate(date)
            setAlertOpen(true)
        }
    }

    return (
        <>
            <AddEventDialog branches={branches} user={user} isOpen={alertOpen} onOpenChange={setAlertOpen} selectedDate={selectedDate} />
            <ViewEventDialog events={selectedEvents} user={user} isOpen={viewEventDialogState} onOpenChange={setViewEventDialogState} selectedDate={selectedDate} />
            <Calendar
                events={events}
            >
                <div className="h-dvh p-14 flex flex-col">
                    <div className="flex px-6 items-center gap-2 mb-6">
                        <CalendarViewTrigger
                            view="month"
                            className="aria-[current=true]:bg-accent"
                        >
                            Month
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
                        <CalendarMonthView toolTipText='Click to view Holiday' handleClick={handleDateClick} />
                    </div>
                </div>
            </Calendar>
        </>

    );
}