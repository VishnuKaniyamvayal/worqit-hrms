import React from 'react'
import Heading from "@/components/Heading"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import BasicDetails from './_components/BasicDetails'
import ProfileSection from './ProfileSection'
import { getEmployeeById } from '@/actions/employees/GetEmployees'

const page = async ({ params }: { params: { id: string } }) => {

    const { id } = params

    const userData = await getEmployeeById(id)

    console.log(userData)

    return (
        <div className='flex flex-col'>
            <Heading heading='Employee Profile' className='py-6' />
            {/* tabs */}
            <Tabs defaultValue="basic_details" className="w-full my-5">
                <div className='grid grid-cols-4 py-5'>
                    {/* update form */}
                    <div className='col-span-4 md:col-span-3 border-[1px] mx-2 rounded-md p-2'>
                        <TabsList>
                            <TabsTrigger value="basic_details">General</TabsTrigger>
                            <TabsTrigger value="attendance">Attendance</TabsTrigger>
                            <TabsTrigger value="salary">Salary</TabsTrigger>
                            <TabsTrigger value="other_details">Other Details</TabsTrigger>
                        </TabsList>
                        <TabsContent value="basic_details">
                            <BasicDetails />
                        </TabsContent>
                        <TabsContent value="attendance">ATT</TabsContent>
                        <TabsContent value="salary">salary</TabsContent>
                        <TabsContent value="other_details">Other</TabsContent>
                    </div>
                    {/* card view */}
                    <div className='col-span-4 md:col-span-1 border-[1px] rounded-md'>
                        <ProfileSection />
                    </div>
                </div>
            </Tabs>
        </div>
    )
}

export default page