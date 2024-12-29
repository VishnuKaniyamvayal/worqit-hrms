import Link from 'next/link'
import React from 'react'

const Logo = () => {
    return (
        <Link href={"/"}>
            <div className="pl-3 pt-3 mb-2 flex items-center gap-3">
                <h3 className="bg-gradient-to-br from-green-500 to-green-700 text-white w-10 text-center p-2 rounded-xl font-extrabold">Q</h3>
                <h2 className="text-xl font-bold">WOR<span className='text-green-500'>Q</span>IT HRMS</h2>
            </div>
        </Link>
    )
}

export default Logo