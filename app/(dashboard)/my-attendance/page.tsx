import React from 'react'
import UserAttendanceCalendar from '../_components/UserAttendanceCalendar/UserAttendanceCalendar'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/utils/authOptions'
import Heading from '@/components/Heading'

const page = async () => {
    // const m = useMutation({
    //     mutationFn: (data: { userId: string, branchId: string }) => createPunch(data.userId, data.branchId),
    //     onSuccess: (response) => {
    //         toast.success("Punch Created", { id: "bank-details-u" })
    //     },
    //     onError: () => {
    //         toast.error("Something went wrong", { id: "bank-details-u" })
    //     }
    // })
    // ajith , cm7zterp700031vssjiac25yu, wayanad: 1
    // amal , cm7zud1cb000c1vss9ujc1ud6, wayanad: 1
    // jacob, cm7ztmstk00091vsswxqjhrxw, 
    // jagin, cm7ztjf1q00061vss5lzfdyfr
    // const handleClick = async () => {
    //     m.mutate({
    //         branchId: "1",
    //         userId: "cm7ztjf1q00061vss5lzfdyfr"
    //     })
    // }
    const user = await getServerSession(authOptions);

    return (
        <div>
            <Heading heading='My Attendance' />
            <UserAttendanceCalendar userId={user?.user.id as string} />
        </div>
    )
}

export default page