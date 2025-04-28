import React from 'react'
import Sample from './Sample'
import { getAllTemp } from '@/actions/employees/GetEmployees';
import Heading from '@/components/Heading';
import { getAllShiftsTemp } from '@/actions/settings/Shifts';

const page = async () => {

    const users = (await getAllTemp()) || [];

    const shifts = (await getAllShiftsTemp()) || [];

    return (
        <div>
            <Heading heading='TESTING PUNCH AND ATTENDANCE PROCESS' className='text-sky-500'></Heading><h2 className='text-destructive'></h2>
            <Sample users={users} shifts={shifts} />
        </div>
    )
}

export default page