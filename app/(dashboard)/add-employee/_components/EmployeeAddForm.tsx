"use client"

import React, { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import BasicDetails from './form_components/BasicDetails'
import { Check, ChevronRight } from 'lucide-react'
import { Session } from 'next-auth'
import BankDetails from './form_components/BankDetails'
import IdentityDetails from './form_components/IdentityDetails'
import AddressDetails from './form_components/AddressDetails'
import { Branch, Designation, Shift } from '@prisma/client'

const EmployeeAddForm = ({ user, branches, designations, shifts }: { user: Session | null, branches: Branch[], designations: Designation[], shifts: Shift[] }) => {
    const [activeTab, setActiveTab] = useState("basic")
    // eslint-disable-next-line
    const [formState, setFormState] = useState<{ [key: string]: any }>({})
    // eslint-disable-next-line
    const updateFormState = (state: string, data: any, shouldSwitchTab?: boolean) => {
        setFormState((prev) => ({
            ...prev,
            [state]: data
        }))

        // If shouldSwitchTab is true, move to the next tab
        if (shouldSwitchTab) {
            const currentTabIndex = tabs.findIndex(tab => tab.tab_id === activeTab)
            if (currentTabIndex < tabs.length - 1) {
                setActiveTab(tabs[currentTabIndex + 1].tab_id)
            }
        }
    }

    const isTabCompleted = (tabId: string) => {
        return formState[tabId] && Object.keys(formState[tabId]).length > 0
    }

    const isTabEnabled = (tabId: string, index: number) => {
        // First tab is always enabled
        if (index === 0) return true;

        // Get all tabs up to the current one (excluding current)
        const previousTabs = tabs.slice(0, index);

        // Enable if all previous tabs are completed
        // OR if the immediate previous tab is completed (for current tab)
        return previousTabs.every(tab => isTabCompleted(tab.tab_id)) ||
            (index > 0 && isTabCompleted(tabs[index - 1].tab_id));
    }

    const tabs = [
        {
            tab_id: "basic",
            tabName: "Basic Details",
            component: <BasicDetails user={user} formState={formState} updateFormState={updateFormState} branches={branches} designations={designations} />
        },
        {
            tab_id: "bank",
            tabName: "Bank Details",
            component: <BankDetails formState={formState} updateFormState={updateFormState} />
        },
        {
            tab_id: "identity",
            tabName: "Identity Details",
            component: <IdentityDetails formState={formState} updateFormState={updateFormState} />
        },
        {
            tab_id: "address",
            tabName: "Address Details",
            component: <AddressDetails shifts={shifts} formState={formState} updateFormState={updateFormState} />
        }
    ]

    return (
        <div className='w-full flex'>
            {/* progress */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="flex flex-col mx-auto gap-2">
                <div className='mx-auto'>
                    <TabsList>
                        {
                            tabs.map((tab, index) => (
                                <TabsTrigger key={tab.tabName} value={tab.tab_id} disabled={!isTabEnabled(tab.tab_id, index)}><span className='font-semibold' >{tab.tabName}</span>
                                    {isTabCompleted(tab.tab_id) ? (
                                        <Check size={16} strokeWidth={2} className="text-green-500 ml-1" />
                                    ) : (
                                        <ChevronRight size={16} />
                                    )}
                                </TabsTrigger>
                            ))
                        }
                    </TabsList>
                </div>
                {
                    tabs.map((tab) => (
                        <div className='mx-auto' key={tab.tabName}>
                            <TabsContent value={tab.tab_id}>{tab.component}</TabsContent>
                        </div>
                    ))
                }
            </Tabs>
        </div>
    )
}

export default EmployeeAddForm