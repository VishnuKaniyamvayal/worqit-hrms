import React from 'react'

const Heading = ({ heading }: { heading: string }) => {
    return (
        <h1 className='text-2xl font-bold md:text-3xl my-4'>{heading}</h1>
    )
}

export default Heading