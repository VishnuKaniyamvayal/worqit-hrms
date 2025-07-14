import Heading from '@/components/Heading'
import React from 'react'
import { DateForm } from './_components/dateFrom'

const page = () => {
  return (
    <div>
      <Heading heading='Payroll Process'></Heading>
      <DateForm />
    </div>
  )
}

export default page