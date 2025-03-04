import { Loader2Icon } from 'lucide-react'
import React from 'react'

const loading = () => {
    return (
        <div className='flex w-full h-screen justify-center items-center'>
            <div className='animate-spin'>
                <Loader2Icon className='text-primary' />
            </div>
        </div>
    )
}

export default loading