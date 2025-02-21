import React from 'react'

const Heading = ({ heading, className }: { heading: string, className?: string }) => {
    return (
        <h1 className={`text-2xl font-bold md:text-3xl ${className}`}>{heading}</h1>
    )
}

export default Heading