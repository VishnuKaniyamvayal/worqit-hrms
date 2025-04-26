
import BreadcrumpHeader from '@/components/BreadcrumpHeader'
import DesktopSidebar, { MobileSideBar } from '@/components/DesktopSidebar'
import ModeToggle from '@/components/ModeToggle'
import { Separator } from '@/components/ui/separator'
import React from 'react'
import { UserType } from '@prisma/client'
import SignoutButton from './_components/UserAttendanceCalendar/SignoutButton'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/utils/authOptions'

const layout = async ({ children }: { children: React.ReactNode }) => {
    const user = await getServerSession(authOptions)

    return (
        <div className='flex h-screen'>
            <DesktopSidebar userType={user?.user.role as UserType} />
            <div className='flex flex-col flex-1 min-h-screen'>
                <header className='flex items-center justify-between px-3 py-4 h-[50px]'>
                    <MobileSideBar />
                    <BreadcrumpHeader />
                    <div className='flex gap-4'>
                        <ModeToggle />
                        {/* <SignedIn> */}
                        {/* <UserButton /> */}
                        {
                            !!user?.user &&
                            <SignoutButton />
                        }
                    </div>
                </header>
                <Separator />
                <div className='overflow-auto'>
                    <div className='flex-1 px-4 container py-4 text-accent-foreground'>
                        {children}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default layout