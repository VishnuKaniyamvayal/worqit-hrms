import React from 'react'
import Heading from "@/components/Heading"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import ProfileSection from './ProfileSection'
import { getEmployeeById } from '@/actions/employees/GetEmployees'
import GeneralData from './GeneralData'
import Shift from './Shift'
import UserAttendanceCalendar from '../../_components/UserAttendanceCalendar/UserAttendanceCalendar'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/utils/authOptions'
import { getAllShifts } from '@/actions/settings/Shifts'

const page = async ({ params }: { params: { id: string } }) => {
    const { id } = params
    const { userData, shiftName } = await getEmployeeById(id)
    if (!userData) {
        return <div className='flex h-screen w-full justify-center items-center'>
            <h5 className='font-bold'>User Not Found</h5>
        </div>
    }
    const userSession = await getServerSession(authOptions)
    const shifts = await getAllShifts()
    return (
        <div className='flex flex-col w-full'>
            <Heading heading='Employee Profile' className='' />
            {/* tabs */}
            <Tabs defaultValue="basic_details" className="w-full mt-[-2px]">
                <div className='grid grid-cols-4 py-5'>
                    <div className='md:hidden col-span-4 w-full md:col-span-1 border-[1px] rounded-md mb-2'>
                        <ProfileSection userData={userData} shiftName={shiftName} />
                    </div>
                    {/* update form */}
                    <div className='col-span-4 md:col-span-3 border-[1px] mx-2 rounded-md p-2'>
                        <TabsList>
                            <TabsTrigger value="basic_details">General</TabsTrigger>
                            <TabsTrigger value="attendance">Attendance</TabsTrigger>
                            <TabsTrigger value="salary">Salary</TabsTrigger>
                            <TabsTrigger value="shift">Shift</TabsTrigger>
                            <TabsTrigger value="other">Other</TabsTrigger>
                        </TabsList>
                        <TabsContent value="basic_details">
                            <GeneralData shifts={shifts} userSession={userSession} userData={userData} />
                        </TabsContent>
                        <TabsContent value="attendance">
                            <UserAttendanceCalendar userId={id} />
                        </TabsContent>
                        <TabsContent value="salary">salary</TabsContent>
                        <TabsContent value="shift">
                            <Shift id={id} />
                        </TabsContent>
                        <TabsContent value="other">Other</TabsContent>
                    </div>
                    {/* card view */}
                    <div className='hidden md:block col-span-4 w-full md:col-span-1 border-[1px] rounded-md'>
                        <ProfileSection userData={userData} shiftName={shiftName} />
                    </div>
                </div>
            </Tabs>
        </div>
    )
}

export default page