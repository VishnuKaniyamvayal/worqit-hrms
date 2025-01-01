"use client"
import Heading from '@/components/Heading'
import React from 'react'
import EmployeesTable from '@/components/DataTable'
import { employeeTable, employeeTableMobile } from '@/lib/datatables/employeeTable'
import { Employee } from '@/types/employeeTable'


const employees: Employee[] = [
    {
        id: "12345",
        employee_id: "12345",
        profile: "https://variety.com/wp-content/uploads/2023/09/GettyImages-1503418942.jpg?w=1024",
        employee_name: "Henry Cavill",
        branch: "Calicut",
        email: "henrycavill@google.com",
        mobile_number: "098976776565",
        date_of_joining: "01/01/2023",
        userType: "12345",
        designation: "Manager",
    },
    {
        id: "123455",
        employee_id: "12345",
        profile: "https://variety.com/wp-content/uploads/2023/09/GettyImages-1503418942.jpg?w=1024",
        employee_name: "Merchant William",
        date_of_joining: "01/01/2023",
        branch: "Kochi",
        email: "merchant@gmail.com",
        userType: "12345",
        mobile_number: "9878675522",
        designation: "SDE 1",
    },
    {
        id: "123451",
        employee_id: "12345",
        profile: "https://variety.com/wp-content/uploads/2023/09/GettyImages-1503418942.jpg?w=1024",
        employee_name: "Billy Butcher",
        branch: "Banglore",
        date_of_joining: "01/01/2023",
        email: "billybutcher@gmail.com",
        userType: "12345",
        mobile_number: "9872348744",
        designation: "SDE 2",
    },
]

const page = () => {
    return (
        <div className='flex flex-col flex-1'>
            <Heading heading='Employees' />
            {/* Desktop and tablet */}
            <div className='hidden md:block'>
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
            <div className='flex md:hidden'>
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