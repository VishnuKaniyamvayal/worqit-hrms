import { Badge } from '@/components/ui/badge'
import Image from 'next/image'
import React from 'react'
import { Separator } from '@/components/ui/separator'
import { Cake, Droplet, Edit, Mail, Phone } from 'lucide-react'
import DataColumn from './_components/DataColumn'
import BankInfoStatus from './_components/BankInfoStatus'
import AdressInfoStatus from './_components/AdressInfoStatus'
import AddressCopyButton from './_components/AddressCopyButton'
import { Address, BankDetail, Branch, Designation, Identity, User } from '@prisma/client'
import { formatDate } from '@/utils/dateFormat'
import { Button } from '@/components/ui/button'

interface props {
    userData: (User & {
        designation?: Designation | null
        Address?: Address | null
        bank_details?: BankDetail | null
        identity?: Identity | null
        branch?: Branch | null
    }),
    shiftName: string | undefined
}
const ProfileSection = ({ userData, shiftName }: props) => {
    return (
        <div className='flex flex-col pt-5 gap-2 px-3'>
            {/* profile */}
            <div className='flex flex-col gap-[2px] justify-center items-center'>
                <Image src={"https://www.perkosis.com/uploads/staffs/big/9.jpg"} alt='Profile image' width={100} height={50} className='rounded-full h-16 w-16 object-cover'></Image>
                <div className='flex justify-center align-center gap-2'>
                    <h5 className='font-bold text-xl'>{userData?.employee_name}</h5>
                    <div>
                        {
                            userData?.is_active ? <Badge>Active</Badge> : <Badge variant={"destructive"}>Inactive</Badge>
                        }
                    </div>
                </div>
                <p className='text-muted-foreground text-sm'>{userData?.designation?.designation} | {userData?.branch?.branch_name}</p>
                <p className='text-muted-foreground text-sm'>{shiftName} | {userData?.employee_id}</p>
            </div>
            <Separator />
            <div className='flex gap-4 items-center justify-between'>
                <h6 className='font-bold'>Personal info</h6>
                <Button size={"icon"} variant={"ghost"}><Edit className='text-primary' size={20} /></Button>
            </div>
            <div className='flex flex-col'>
                <div className='flex flex-row justify-between'>
                    <DataColumn
                        icon={<Mail size={14} className='text-muted-foreground' />}
                        name='Email'
                        data={userData?.email}
                    />
                    <DataColumn
                        icon={<Phone size={14} className='text-muted-foreground' />}
                        name='Contact'
                        data={userData?.mobile_number}
                    />
                </div>
                <div className='flex flex-row justify-between'>
                    <DataColumn
                        icon={<Droplet size={14} className='text-muted-foreground' />}
                        name='Blood group'
                        data={userData.blood_group}
                    />
                    <DataColumn
                        icon={<Cake size={14} className='text-muted-foreground' />}
                        name='Birthday'
                        data={formatDate(userData.dob)}
                    />
                </div>
            </div>
            <Separator />
            {/* bank details */}
            <div className='flex flex-col'>
                <div className='flex gap-4 items-center justify-between'>
                    <h6 className='font-bold'>Bank info</h6>
                    <Button size={"icon"} variant={"ghost"}><Edit className='text-primary' size={20} /></Button>
                </div>
                <BankInfoStatus bankData={userData.bank_details} />
            </div>
            {/* Address */}
            <div className='flex flex-col'>
                <div className='flex gap-4 items-center justify-between'>
                    <div className='flex items-center gap-2'>
                        <h6 className='font-bold'>Address info</h6>
                        <AddressCopyButton address={userData.Address} />
                    </div>
                    <Button size={"icon"} variant={"ghost"}><Edit className='text-primary' size={20} /></Button>
                </div>
                <AdressInfoStatus addressData={userData.Address} />
            </div>
        </div>
    )
}

export default ProfileSection