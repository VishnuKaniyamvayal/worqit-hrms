import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import React from 'react'

const UserProfileName = ({ name, profile, email }: { name: string, profile: string, email?: string }) => {
    return (
        <div className='flex flex-1 gap-2'>
            {/* image */}
            <Avatar>
                <AvatarImage src={profile} className='object-cover' />
                <AvatarFallback>{name[0] + name[1]}</AvatarFallback>
            </Avatar>
            <div className='flex flex-col gap-1 justify-center font-semibold'>
                <p>{name}</p>
                {
                    email &&
                    <p
                        className='text-xs text-muted-foreground cursor-pointer
                        hover:text-primary/80'>
                        {email}
                    </p>
                }

            </div>
        </div>
    )
}

export default UserProfileName