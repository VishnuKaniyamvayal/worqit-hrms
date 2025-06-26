import React from 'react'
import { Card } from './ui/card'
import { Badge } from './ui/badge'
import { Button } from './ui/button'

const UserCard = () => {
  return (
    <Card className='w-[300px]'>
        <div className='flex flex-col py-4'>
        {/* image */}
        <img  className='w-[70px] h-[70px] rounded-full object-cover mx-auto relative' src="https://www.perkosis.com/uploads/staffs/big/9.jpg" alt="" />
        <div className='flex mx-auto gap-2'>
            <h5 className='text-center text-xl font-bold'>Jacob Joseph</h5> | 
            <div>
                <Badge>Active</Badge>
            </div>
        </div>
            <h6 className='text-center'>Sr Manager</h6>
        </div>
        <div className='flex flex-col gap-2 px-4 pb-4'>
            <div className='flex justify-between items-center'>
                <p>Email</p>
                <p>aju@mail.com</p>
            </div>
            <div className='flex justify-between items-center'>
                <p>Phone</p>
                <p>Jacob</p>
            </div>
            <div className='flex justify-between items-center'>
                <p>Shift</p>
                <p>Morning</p>
            </div>
        </div>
        <div className='flex justify-center items-center px-4 pb-3'>
            <Button className='w-full'>Assign Salary</Button>
        </div>
    </Card>
  )
}

export default UserCard