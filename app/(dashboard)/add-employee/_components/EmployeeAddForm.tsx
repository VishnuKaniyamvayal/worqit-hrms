"use client"

import React, { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import BasicDetails from './form_components/BasicDetails'
import { ChevronRight } from 'lucide-react'
import { Session } from 'next-auth'
import BankDetails from './form_components/BankDetails'
import IdentityDetails from './form_components/IdentityDetails'

const EmployeeAddForm = ({ user }: { user: Session | null }) => {

    const [formState, setFormState] = useState({})

    const updateFormState = (state: string, data: any) => {
        setFormState((prev) => ({
            ...prev,
            [state]: data
        }))
    }


    const tabs = [
        {
            tabName: "Basic Details",
            component: <BasicDetails session={user} formState={formState} updateFormState={updateFormState} />
        },
        {
            tabName: "Bank Details",
            component: <BankDetails session={user} formState={formState} updateFormState={updateFormState} />
        },
        {
            tabName: "Identity Details",
            component: <IdentityDetails session={user} formState={formState} updateFormState={updateFormState} />
        }
    ]

    return (
        <div className='w-full flex'>
            {/* progress */}
            <Tabs defaultValue={tabs[0].tabName} className="flex flex-col mx-auto gap-2">
                <div className='mx-auto'>
                    <TabsList>
                        {
                            tabs.map((tab) => (
                                <TabsTrigger key={tab.tabName} value={tab.tabName}><span className='font-semibold'>{tab.tabName}</span><ChevronRight size={16} /></TabsTrigger>
                            ))
                        }
                    </TabsList>
                </div>
                {
                    tabs.map((tab) => (
                        <div className='mx-auto'>
                            <TabsContent key={tab.tabName} value={tab.tabName}>{tab.component}</TabsContent>
                        </div>
                    ))
                }
            </Tabs>
        </div>
    )
}

export default EmployeeAddForm