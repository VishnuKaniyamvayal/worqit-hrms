"use client"
import { salaryAssignTable } from '@/app/_datatables/salaryAssignTable'
import DataTable from '@/components/DataTable'
import { Employee } from '@/types/employeeTable'
import React, { useState } from 'react'
import { AssignDrawer } from './_components/AssignDrawer'
import { serializedSalaryComponents } from '@/actions/settings/Salary'

interface Props {
  employees:Employee[],
  salaryComponents: serializedSalaryComponents[]
}

const SalaryAssignTable = ({employees,salaryComponents}:Props) => {

  const [selectedEmployees, setSelectedEmployees] = useState<Employee[]>([])

  return (
    <>
    <div className='mb-5'>
          <AssignDrawer salaryComponents={salaryComponents} selectedEmployees={selectedEmployees}/>
        </div>
    <DataTable
            enableRowSelection
            onSelectionChange={(data)=>{
              if (JSON.stringify(data) !== JSON.stringify(selectedEmployees)) {
                setSelectedEmployees(data);
              }
            }}

            searchableFields={
              [
              {
                  key: "employee_id",
                  name: "Employee Id"
              },
              {
                  key: "employee_name",
                  name: "Employee Name"
              },
              {
                  key: "email",
                  name: "Email"
              },
                ]
            }
            columns={salaryAssignTable} data={employees}/>
            </>
  )
}

export default SalaryAssignTable