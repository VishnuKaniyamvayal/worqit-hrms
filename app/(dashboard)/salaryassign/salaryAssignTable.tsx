"use client"
import { salaryAssignTable } from '@/app/_datatables/salaryAssignTable'
import DataTable from '@/components/DataTable'
import { Employee } from '@/types/employeeTable'
import React from 'react'

const salaryAssignTableComp = ({employees}:{employees:Employee[]}) => {
  return (
    <DataTable
            enableRowSelection
            onSelectionChange={(data)=>{
                console.log(data)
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
  )
}

export default salaryAssignTableComp