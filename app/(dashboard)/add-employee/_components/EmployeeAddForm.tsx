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
        <div className='flex flex-col flex-1'>
            {/* progress */}
            <div className='flex flex-1 justify-start gap-0'>
                <Tabs defaultValue={tabs[0].tabName} className="w-[400px]">
                    <TabsList>
                        {
                            tabs.map((tab) => (
                                <TabsTrigger key={tab.tabName} value={tab.tabName}>{tab.tabName}<ChevronRight size={16} /></TabsTrigger>
                            ))
                        }
                    </TabsList>
                    {
                        tabs.map((tab) => (
                            <TabsContent key={tab.tabName} value={tab.tabName}>{tab.component}</TabsContent>
                        ))
                    }
                </Tabs>
            </div>
        </div>
    )
}

export default EmployeeAddForm