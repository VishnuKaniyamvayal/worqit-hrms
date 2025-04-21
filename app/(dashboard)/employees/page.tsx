import Heading from '@/components/Heading'
import React from 'react'
import EmployeesTable from '@/components/DataTable'
import { employeeTable, employeeTableMobile } from '@/app/_datatables/employeeTable'
import { getAllEmployees } from '@/actions/employees/GetEmployees'

const page = async () => {
    const employees = await getAllEmployees()
    return (
        <div className='flex flex-col flex-1'>
            <Heading heading='Employees' />
            {/* Desktop and tablet */}
            <div className='hidden md:block mt-5'>
                <EmployeesTable
                    columns={employeeTable}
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
                    data={employees} />
            </div>
            {/* mobile */}
            <div className='flex md:hidden mt-5'>
                <EmployeesTable
                    columns={employeeTableMobile}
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
                    data={employees}
                />
            </div>
        </div>
    )
}
export default page