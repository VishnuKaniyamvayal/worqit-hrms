import React from 'react'
import UserAttendanceCalendar from '../_components/UserAttendanceCalendar/UserAttendanceCalendar'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/utils/authOptions'
import Heading from '@/components/Heading'

const page = async () => {
    const user = await getServerSession(authOptions);

    return (
        <div>
            <Heading heading='My Attendance' />
            <UserAttendanceCalendar userId={user?.user.id as string} />
        </div>
    )
}

export default page