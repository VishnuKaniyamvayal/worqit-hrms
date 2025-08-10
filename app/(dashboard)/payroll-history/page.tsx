import { redirect } from 'next/navigation'
import React from 'react'

const page = () => {

    redirect("/employees")
    
    return (
        <div>page</div>
    )
}

export default page