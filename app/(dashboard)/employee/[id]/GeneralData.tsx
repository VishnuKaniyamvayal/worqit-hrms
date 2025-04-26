"use client"
import React, { useState } from 'react'
import BasicDetails from '../../add-employee/_components/form_components/BasicDetails'
import { Address, BankDetail, Designation, Identity, Shift, User } from '@prisma/client'
import { ScrollArea } from '@/components/ui/scroll-area'
import BankDetails from '../../add-employee/_components/form_components/BankDetails'
import IdentityDetails from '../../add-employee/_components/form_components/IdentityDetails'
import AddressDetails from '../../add-employee/_components/form_components/AddressDetails'
import { Session } from 'next-auth'

interface props {
    userData: (User & {
        designation?: Designation | null
        Address?: Address | null
        bank_details?: BankDetail | null
        identity?: Identity | null
    }),
    userSession: Session | null,
    shifts: Shift[]
}

const GeneralData = ({ userData, userSession, shifts }: props) => {
    // eslint-disable-next-line
    const [formState, setFormState] = useState<{ [key: string]: any }>({})
    // eslint-disable-next-line
    const updateFormState = (state: string, data: any, shouldSwitchTab?: boolean) => {
        setFormState((prev) => ({
            ...prev,
            [state]: data
        }))
        if (shouldSwitchTab) return shouldSwitchTab
    }

    // set up form state
    formState["basic"] = userData
    formState["bank"] = userData.bank_details
    formState["identity"] = userData.identity
    formState["address"] = userData.Address

    return (
        <div>
            <ScrollArea className='h-[70vh]'>
                <h4 className='ml-5 my-2 font-bold'>Basic details</h4>
                <BasicDetails user={userSession} formState={formState} updateFormState={updateFormState} isProfileView={true} />
                <h4 className='ml-5 my-2 font-bold'>Bank details</h4>
                <BankDetails formState={formState} updateFormState={updateFormState} isProfileView={true} />
                <h4 className='ml-5 my-2 font-bold'>Identity details</h4>
                <IdentityDetails formState={formState} updateFormState={updateFormState} isProfileView={true} />
                <h4 className='ml-5 my-2 font-bold'>Address details</h4>
                <AddressDetails shifts={shifts} formState={formState} updateFormState={updateFormState} isProfileView={true} />
            </ScrollArea>
        </div>
    )
}

export default GeneralData