'use client'

import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { FormEvent, useState } from 'react'
import LoginCard from './_components/LoginCard'
import LoginImage from "@/app/assets/login.jpg"

export default function Login() {
    const router = useRouter()

    return (
        <div className='grid grid-cols-1 md:grid-cols-2 h-screen'>
            <div className="hidden md:block">
                <div className="relative h-screen w-full">
                    <img
                        className='h-full w-full object-cover'
                        src={LoginImage.src}
                        alt="LOGIN IMAGE"
                    />

                    <div className='absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent'></div>

                    <h1 className='absolute top-10 left-10 text-5xl font-bold text-white'>
                        WORQIT
                    </h1>
                    <h1 className='absolute top-20 left-[170px] mt-2 text-xl font-bold text-white'>
                        HRMS
                    </h1>
                    <h1 className='absolute bottom-[20px] left-[60px] text-5xl font-extrabold text-white'>
                        Simple HR, <span className='text-green-500'>Smarter</span> Work!
                    </h1>
                </div>
            </div>

            {/* Right side - Login card */}
            <div className='flex items-center justify-center'>
                <LoginCard />
            </div>
        </div>
    )
}