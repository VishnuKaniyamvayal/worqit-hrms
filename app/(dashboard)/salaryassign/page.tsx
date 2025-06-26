import { getAllEmployees } from '@/actions/employees/GetEmployees'
import AssignTable from "./salaryAssignTable"
import Heading from '@/components/Heading'
import React from 'react'

const page = async () => {

  const employees = await getAllEmployees()

  return (
    <div>
        <Heading heading='Salary Assign' className='mb-5'></Heading>
        <AssignTable employees={employees}/>
    </div>
  )
}

export default page