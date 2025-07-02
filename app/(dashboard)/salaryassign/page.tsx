import { getAllEmployees } from '@/actions/employees/GetEmployees'
import AssignTable from "./salaryAssignTable"
import Heading from '@/components/Heading'
import React from 'react'
import { getAllSalaryComponents } from '@/actions/settings/Salary'

const page = async () => {
  const employees = await getAllEmployees()
  const salaryComponents = await getAllSalaryComponents()
  return (
    <div>
        <Heading heading='Salary Assign' className='mb-5'></Heading>
        <AssignTable employees={employees} salaryComponents={salaryComponents || []}/>
    </div>
  )
}

export default page