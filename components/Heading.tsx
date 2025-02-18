import React from 'react'

const Heading = ({ heading, className }: { heading: string, className?: string }) => {
    return (
        <h1 className={`text-2xl font-bold md:text-3xl my-4${className}`}>{heading}</h1>
    )
}

export default Heading