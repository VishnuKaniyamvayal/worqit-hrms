import { redirect } from 'next/navigation'
import React from 'react'

const page = () => {

    redirect("/my-profile")
    
    return (
        <div>page</div>
    )
}

export default page