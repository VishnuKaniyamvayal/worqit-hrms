import { getAllHoliday } from '@/actions/attendance/holiday'
import { getAllBranches } from '@/actions/settings/Branches'
import HCalendar from '@/components/HCalendar'
import { authOptions } from '@/utils/authOptions'
import { UserType, WorkCalendar, Branch } from '@prisma/client'
import { getServerSession } from 'next-auth'
import React from 'react'

const page = async () => {

    const branches = await getAllBranches()
    const session = await getServerSession(authOptions)
    const allHolidays = await getAllHoliday()
    const events = allHolidays.map((holiday: WorkCalendar & { branch?: Branch }) => ({
        id: holiday.id,
        start: holiday.date,
        end: holiday.date,
        title: (holiday.description || "") + " ( " + (session?.user.role == UserType.ADMIN ? holiday.branch?.branch_name + " )" : "")
    }))
    return (
        <div className='mt-[-50px]'>
            <HCalendar events={events} branches={branches} user={{ role: session?.user.role as UserType, branch_id: session?.user.branchId as string }} />
        </div>
    )
}

export default page