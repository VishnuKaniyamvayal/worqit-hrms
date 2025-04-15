"use client"

import { getAttendanceByUserId } from '@/actions/attendance/getAttendance'
import { Calendar, CalendarCurrentDate, CalendarMonthView, CalendarNextTrigger, CalendarPrevTrigger, CalendarTodayTrigger } from '@/components/ui/full-calendar-attendance'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import React, { useState } from 'react'

const UserCalendar = ({ userId, initialEvents }: { userId: string, initialEvents: any[] }) => {
    const [events, setEvents] = useState(initialEvents)
    const handleClick = () => {
    }

    // const handleMonthChange = async (month: number, year: number) => {
    //     const updatedEvents = await getAttendanceByUserId(userId, month, year)
    //     const newEvents = updatedEvents.map((data) => {
    //         return ({
    //             id: data.id,
    //             start: data.date,
    //             end: data.date,
    //             title: "1",
    //             status: data.status
    //         })
    //     })
    //     setEvents(newEvents)
    // }

    return (
        <Calendar
            events={initialEvents}
        >
            <div className="h-full flex flex-col">
                <div className="flex px-6 items-center gap-2 mb-6">
                    <span className="flex-1" />
                    <CalendarCurrentDate />
                    <CalendarPrevTrigger
                    >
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
                    <CalendarMonthView handleClick={handleClick} toolTipText={"Click to change status"} />
                </div>
            </div>
        </Calendar>
    )
}




export default UserCalendar