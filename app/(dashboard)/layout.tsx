import BreadcrumpHeader from '@/components/BreadcrumpHeader'
import DesktopSidebar, { MobileSideBar } from '@/components/DesktopSidebar'
import ModeToggle from '@/components/ModeToggle'
import { Separator } from '@/components/ui/separator'
import React from 'react'

const layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className='flex h-screen'>
            <DesktopSidebar />
            <div className='flex flex-col flex-1 min-h-screen'>
                <header className='flex items-center justify-between px-3 py-4 h-[50px]'>
                    <MobileSideBar />
                    <BreadcrumpHeader />
                    <div className='flex gap-4'>
                        <ModeToggle />
                        {/* <SignedIn> */}
                        {/* <UserButton /> */}
                        {/* </SignedIn> */}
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