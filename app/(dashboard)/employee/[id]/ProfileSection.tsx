import { Badge } from '@/components/ui/badge'
import Image from 'next/image'
import React from 'react'
import { Separator } from '@/components/ui/separator'
import { Cake, Droplet, Edit, Mail, Phone } from 'lucide-react'
import DataColumn from './_components/DataColumn'
import BankInfoStatus from './_components/BankInfoStatus'
import AdressInfoStatus from './_components/AdressInfoStatus'
import AddressCopyButton from './_components/AddressCopyButton'

const ProfileSection = () => {

    return (
        <div className='flex flex-col pt-5 gap-2 px-3'>
            {/* profile */}
            <div className='flex flex-col gap-[2px] justify-center items-center'>
                <Image src={"https://www.perkosis.com/uploads/staffs/big/9.jpg"} alt='Profile image' width={100} height={50} className='rounded-full h-16 w-16 object-cover'></Image>
                <div className='flex justify-center align-center gap-2'>
                    <h5 className='font-bold text-xl'>John Doe</h5>
                    <div>
                        <Badge>Active</Badge>
                    </div>
                </div>
                <p className='text-muted-foreground text-sm'>Software Engineer | calicut</p>
                <p className='text-muted-foreground text-sm'>Emp123</p>
            </div>
            <Separator />
            <div className='flex gap-4 items-center justify-between'>
                <h6 className='font-bold'>Personal info</h6>
                <Edit className='text-primary' size={20} />
            </div>
            <div className='grid grid-cols-2'>
                <DataColumn
                    icon={<Mail size={14} className='text-muted-foreground' />}
                    name='Email'
                    data='johndoe@gmail.com'
                />
                <DataColumn
                    icon={<Phone size={14} className='text-muted-foreground' />}
                    name='Contact'
                    data='+919898786564'
                />
                <DataColumn
                    icon={<Droplet size={14} className='text-muted-foreground' />}
                    name='Blood group'
                    data='AB+ve'
                />
                <DataColumn
                    icon={<Cake size={14} className='text-muted-foreground' />}
                    name=''
                    data='19-sep-2001'
                />
            </div>
            <Separator />
            {/* bank details */}
            <div className='flex flex-col'>
                <div className='flex gap-4 items-center justify-between'>
                    <h6 className='font-bold'>Bank info</h6>
                    <Edit className='text-primary' size={20} />
                </div>
                <BankInfoStatus />
            </div>
            {/* Address */}
            <div className='flex flex-col'>
                <div className='flex gap-4 items-center justify-between'>
                    <div className='flex items-center gap-2'>
                        <h6 className='font-bold'>Address info</h6>
                        <AddressCopyButton />
                    </div>
                    <Edit className='text-primary' size={20} />
                </div>
                <AdressInfoStatus />
            </div>
        </div>
    )
}

export default ProfileSection