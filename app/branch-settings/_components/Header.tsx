"use client"

import ModeToggle from '@/components/ModeToggle'
import { Button } from '@/components/ui/button'
import { LogOut } from 'lucide-react'
import { Session } from 'next-auth'
import { signOut } from 'next-auth/react'
import React from 'react'

const Header = ({ user }: { user: Session | null }) => {

    return (
        <>
            <header className='flex items-center justify-end px-3 py-4 h-[50px] border-b'>
                <div className='flex gap-4'>
                    <ModeToggle />
                    {/* <SignedIn> */}
                    {/* <UserButton /> */}
                    {
                        !!user &&
                        <Button size={"icon"} variant={'outline'} onClick={() => { signOut() }}><LogOut /></Button>
                    }
                </div>
            </header>
        </>
    )
}

export default Header