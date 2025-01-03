import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import BasicDetails from './form_components/BasicDetails'
import { ChevronRight } from 'lucide-react'

const EmployeeAddForm = () => {
    const tabs = [
        {
            tabName: "Basic Details",
            component: <BasicDetails />
        },
        {
            tabName: "Bank Details",
            component: <BasicDetails />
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